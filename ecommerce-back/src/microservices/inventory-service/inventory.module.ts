import { Module } from '@nestjs/common';
import { Transport, ClientsModule } from '@nestjs/microservices';
import { InventoryService } from './inventory.service';
import { InventoryController } from 'src/microservices/inventory-service/inventory.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'KAFKA_SERVICE',
        transport: Transport.KAFKA,
        options: {
          client: {
            clientId: 'inventory-producer',
            brokers: ['localhost:9094'],
          },
          consumer: {
            groupId: 'inventory-producer-group',
          },
        },
      },
    ]),
  ],
  controllers: [InventoryController],
  providers: [PrismaService, InventoryService],
})
export class InventoryModule {}
