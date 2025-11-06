import { Controller, Inject } from '@nestjs/common';
import { ClientKafka, EventPattern, Payload } from '@nestjs/microservices';
import type { Order, OrderItem } from '@prisma/client';

export type OrderMessage = Order & { OrderItem: OrderItem[] };

@Controller()
export class PaymentController {
  constructor(@Inject('KAFKA_SERVICE') private kafka: ClientKafka) {}

  @EventPattern('PENDING_PAYMENT')
  async handleOrderCreated(@Payload() order: OrderMessage) {
    await new Promise((resolve) => setTimeout(resolve, 30000));

    const isSuccessful = Math.random() < 0.8;

    const paymentResult = {
      ...order,
      status: isSuccessful ? 'PAYMENT_CONFIRMED' : 'PAYMENT_FAILED',
    };

    this.kafka.emit(paymentResult.status, paymentResult);
  }
}
