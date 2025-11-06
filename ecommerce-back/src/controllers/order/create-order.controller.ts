import {
  BadRequestException,
  Body,
  Controller,
  Inject,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { Decimal } from '@prisma/client/runtime/library';
import { CurrentUser } from 'src/auth/current-user-decorator';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import type { TokenSchema } from 'src/auth/jwt.strategy';
import { ZodValidationPipe } from 'src/pipes/zod-validation.pipe';
import { PrismaService } from 'src/prisma/prisma.service';
import { z } from 'zod';

export const createOrderBodySchema = z
  .array(
    z.object({
      productId: z.uuid(),
      quantity: z.number().int().positive(),
    }),
  )
  .min(1, 'The order must contain at least one item.')
  .refine(
    (items) => {
      const ids = items.map((i) => i.productId);
      const uniqueIds = new Set(ids);
      return ids.length === uniqueIds.size;
    },
    { message: 'Duplicate productId entries are not allowed.' },
  );

const createBodyValidationPipe = new ZodValidationPipe(createOrderBodySchema);

type CreateOrderBodySchema = z.infer<typeof createOrderBodySchema>;

@Controller('/order')
@UseGuards(JwtAuthGuard)
export class CreateOrder {
  constructor(
    private prisma: PrismaService,
    @Inject('KAFKA_SERVICE') private kafka: ClientKafka,
  ) {}

  @Post()
  async createOrder(
    @CurrentUser() user: TokenSchema,
    @Body(createBodyValidationPipe) data: CreateOrderBodySchema,
  ) {
    const productIds = data.map((item) => item.productId);
    const products = await this.prisma.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true, name: true, price: true, stock: true },
    });

    if (products.length !== productIds.length)
      throw new BadRequestException('One or more products do not exist.');

    const productMap = new Map(products.map((p) => [p.id, p]));
    let total = new Decimal(0);

    const orderItemsData = data.map((item) => {
      const product = productMap.get(item.productId);
      if (!product)
        throw new BadRequestException(`Product not found: ${item.productId}`);

      if (product.stock < item.quantity)
        throw new BadRequestException(
          `Insufficient stock for product "${product.name}".`,
        );

      const itemTotal = new Decimal(product.price).mul(item.quantity);
      total = total.add(itemTotal);

      return {
        productId: item.productId,
        quantity: item.quantity,
        price: product.price,
      };
    });

    const order = await this.prisma.order.create({
      data: {
        userId: user.userId,
        total,
        OrderItem: {
          create: orderItemsData,
        },
      },
      include: {
        OrderItem: true,
      },
    });

    if (order.id) this.kafka.emit('PENDING_PAYMENT', order);

    return order;
  }
}
