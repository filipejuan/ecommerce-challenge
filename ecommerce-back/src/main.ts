import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { Env } from 'src/env';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { PaymentModule } from 'src/microservices/payment-service/payment.module';
import { InventoryModule } from 'src/microservices/inventory-service/inventory.module';
import { ensureKafkaTopics } from 'src/utils/kafka/createTopics';
import { OrderModule } from 'src/microservices/order-service/order.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const paymentMicroservice =
    await NestFactory.createMicroservice<MicroserviceOptions>(PaymentModule, {
      transport: Transport.KAFKA,
      options: {
        client: {
          clientId: 'payment-service',
          brokers: ['localhost:9094'],
        },
        consumer: {
          groupId: 'payment-consumer',
        },
      },
    });

  const stockMicroservice =
    await NestFactory.createMicroservice<MicroserviceOptions>(InventoryModule, {
      transport: Transport.KAFKA,
      options: {
        client: {
          clientId: 'inventory-service',
          brokers: ['localhost:9094'],
        },
        consumer: {
          groupId: 'inventory-consumer',
        },
      },
    });

  const orderMicroservice =
    await NestFactory.createMicroservice<MicroserviceOptions>(OrderModule, {
      transport: Transport.KAFKA,
      options: {
        client: {
          clientId: 'order-service',
          brokers: ['localhost:9094'],
        },
        consumer: {
          groupId: 'order-consumer',
        },
      },
    });

  const configService = app.get<ConfigService<Env, true>>(ConfigService);
  const port = configService.get('PORT', { infer: true });

  await ensureKafkaTopics();

  await Promise.all([
    app.startAllMicroservices(),
    paymentMicroservice.listen(),
    stockMicroservice.listen(),
    orderMicroservice.listen(),
  ]);

  app.enableCors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    credentials: true,
  });

  await app.listen(port);
}
void bootstrap();
