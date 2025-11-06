import { Module } from '@nestjs/common';
import { Transport, ClientsModule } from '@nestjs/microservices';
import { OrderController } from 'src/microservices/order-service/order.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'KAFKA_SERVICE',
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'order-producer',
            brokers: ['localhost:9094'],
          },
          consumer: {
            groupId: 'order-producer-group',
          },
        },
      },
    ]),
  ],
  controllers: [OrderController],
  providers: [PrismaService],
})
export class OrderModule {}
