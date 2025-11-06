import { Module } from '@nestjs/common';
import { CreateOrder } from './create-order.controller';
import { GetOrder } from './get-order.controller';
import { ListOrders } from './list-orders.controller';
import { UpdateOrder } from './update-order.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'KAFKA_SERVICE',
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'order-service',
            brokers: ['localhost:9094'],
          },
          producerOnlyMode: true,
        },
      },
    ]),
  ],
  controllers: [CreateOrder, GetOrder, ListOrders, UpdateOrder],
  providers: [PrismaService],
})
export class OrderModule {}
