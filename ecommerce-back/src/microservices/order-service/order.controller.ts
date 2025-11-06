import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import type { OrderMessage } from 'src/microservices/payment-service/payment.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Controller()
export class OrderController {
  constructor(private prisma: PrismaService) {}

  @EventPattern('PAYMENT_CONFIRMED')
  @EventPattern('PAYMENT_FAILED')
  @EventPattern('CONFIRMED')
  @EventPattern('CANCELLED')
  async listenerOrderStatus(@Payload() order: OrderMessage) {
    const existing = await this.prisma.order.findUnique({
      where: { id: order.id },
    });
    if (!existing) return;

    return this.prisma.order.update({
      where: { id: order.id },
      data: { status: order.status },
    });
  }
}
