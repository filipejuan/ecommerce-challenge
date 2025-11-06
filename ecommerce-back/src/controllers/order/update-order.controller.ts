import {
  BadRequestException,
  Body,
  Controller,
  NotFoundException,
  Param,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { Decimal } from '@prisma/client/runtime/library';
import { CurrentUser } from 'src/auth/current-user-decorator';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import type { TokenSchema } from 'src/auth/jwt.strategy';
import { createOrderBodySchema } from 'src/controllers/order/create-order.controller';
import { ZodValidationPipe } from 'src/pipes/zod-validation.pipe';
import { PrismaService } from 'src/prisma/prisma.service';
import { z } from 'zod';

const createBodyValidationPipe = new ZodValidationPipe(createOrderBodySchema);

type CreateOrderBodySchema = z.infer<typeof createOrderBodySchema>;

@Controller('/order')
@UseGuards(JwtAuthGuard)
export class UpdateOrder {
  constructor(private prisma: PrismaService) {}

  @Patch('/:id')
  async updateOrder(
    @Param('id') id: string,
    @CurrentUser() user: TokenSchema,
    @Body(createBodyValidationPipe) data: CreateOrderBodySchema,
  ) {
    const existingOrder = await this.prisma.order.findUnique({
      where: { id, userId: user.userId },
      include: { OrderItem: true },
    });

    if (!existingOrder) throw new NotFoundException('Order not found.');

    const productIds = data.map((item) => item.productId);
    const products = await this.prisma.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true, price: true },
    });

    if (products.length !== productIds.length)
      throw new BadRequestException('One or more products do not exist.');

    const productMap = new Map(products.map((p) => [p.id, p.price]));
    let total = new Decimal(0);

    const orderItemsData = data.map((item) => {
      const price = productMap.get(item.productId);
      if (!price) {
        throw new BadRequestException(`Product not found: ${item.productId}`);
      }

      const itemTotal = new Decimal(price).mul(item.quantity);
      total = total.add(itemTotal);

      return {
        orderId: id,
        productId: item.productId,
        quantity: item.quantity,
        price,
      };
    });

    const updatedOrder = await this.prisma.$transaction(async (prisma) => {
      await prisma.orderItem.deleteMany({
        where: { orderId: id },
      });

      await prisma.orderItem.createMany({
        data: orderItemsData,
      });

      return prisma.order.update({
        where: { id },
        data: { total },
        include: { OrderItem: true },
      });
    });

    return updatedOrder;
  }
}
