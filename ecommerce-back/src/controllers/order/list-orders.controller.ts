import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { CurrentUser } from 'src/auth/current-user-decorator';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import type { TokenSchema } from 'src/auth/jwt.strategy';
import { ZodValidationPipe } from 'src/pipes/zod-validation.pipe';
import { PrismaService } from 'src/prisma/prisma.service';
import { z } from 'zod';

const pageQueryParamSchema = z
  .string()
  .optional()
  .default('1')
  .transform(Number)
  .pipe(z.number().min(1));

const queryValidationPipe = new ZodValidationPipe(pageQueryParamSchema);
type PageQueryParamSchema = z.infer<typeof pageQueryParamSchema>;

@Controller('/order')
@UseGuards(JwtAuthGuard)
export class ListOrders {
  constructor(private prisma: PrismaService) {}

  @Get()
  async listOrders(
    @CurrentUser() user: TokenSchema,
    @Query('page', queryValidationPipe) page: PageQueryParamSchema,
  ) {
    const perPage = 10;

    const orders = await this.prisma.order.findMany({
      where: { userId: user.userId },
      take: perPage,
      skip: (page - 1) * perPage,
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        total: true,
        status: true,
        createdAt: true,
        OrderItem: {
          select: {
            quantity: true,
            productId: true,
          },
        },
      },
    });
    return { orders };
  }
}
