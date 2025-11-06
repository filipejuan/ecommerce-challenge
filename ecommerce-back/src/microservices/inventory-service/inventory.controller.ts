import { Controller, Inject } from '@nestjs/common';
import { ClientKafka, EventPattern, Payload } from '@nestjs/microservices';
import { InventoryService } from './inventory.service';
import type { OrderMessage } from 'src/microservices/payment-service/payment.controller';

@Controller()
export class InventoryController {
  constructor(
    @Inject('KAFKA_SERVICE') private kafka: ClientKafka,
    private readonly inventoryService: InventoryService,
  ) {}

  @EventPattern('PAYMENT_CONFIRMED')
  async handlePaymentConfirmed(@Payload() order: OrderMessage) {
    const success = await this.inventoryService.processOrderStock(order);

    const result = {
      ...order,
      status: success ? 'CONFIRMED' : 'CANCELLED',
    };

    this.kafka.emit(result.status, result);
  }
}
