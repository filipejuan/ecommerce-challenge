import { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { Server } from 'http';
import { AppModule } from 'src/app.module';
import { PrismaService } from 'src/prisma/prisma.service';
import request from 'supertest';
import { createProducts, createUser, generateToken } from 'test/utils';

describe('List Orders (E2E)', () => {
  let app: INestApplication<Server>;
  let prisma: PrismaService;
  let jwt: JwtService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    prisma = moduleRef.get(PrismaService);
    jwt = moduleRef.get(JwtService);

    await app.init();
  });

  test('[GET] /order', async () => {
    const user = await createUser(prisma);
    const accessToken = generateToken(jwt, user);
    const [product1, product2] = await createProducts(prisma);

    const orderProducts = [
      {
        productId: product1.id,
        quantity: 2,
        price: new Prisma.Decimal(49.9),
      },
      {
        productId: product2.id,
        quantity: 1,
        price: new Prisma.Decimal(60.0),
      },
    ];

    const order = await prisma.order.create({
      data: {
        userId: user.id,
        total: new Prisma.Decimal(159.8),
        OrderItem: {
          create: orderProducts,
        },
      },
      include: {
        OrderItem: true,
      },
    });

    const response = await request(app.getHttpServer())
      .get('/order')
      .set('Authorization', `Bearer ${accessToken}`)
      .send();

    expect(response.statusCode).toBe(200);
    expect(response.body).toMatchObject({
      orders: [
        {
          id: order.id,
          status: 'PENDING_PAYMENT',
          total: order.total.toString(),
          OrderItem: [
            {
              productId: orderProducts[0].productId,
              quantity: orderProducts[0].quantity,
            },
            {
              productId: orderProducts[1].productId,
              quantity: orderProducts[1].quantity,
            },
          ],
        },
      ],
    });
  });
});
