import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { CurrentUser } from 'src/auth/current-user-decorator';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import type { TokenSchema } from 'src/auth/jwt.strategy';
import { PrismaService } from 'src/prisma/prisma.service';

@Controller('/order')
@UseGuards(JwtAuthGuard)
export class GetOrder {
  constructor(private prisma: PrismaService) {}

  @Get('/:id')
  async getOrder(@CurrentUser() user: TokenSchema, @Param('id') id: string) {
    const order = await this.prisma.order.findUnique({
      where: { id, userId: user.userId },
      include: { OrderItem: true },
    });
    return order;
  }
}
