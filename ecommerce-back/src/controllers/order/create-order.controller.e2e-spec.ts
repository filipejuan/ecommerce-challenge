import { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { Server } from 'http';
import { AppModule } from 'src/app.module';
import { PrismaService } from 'src/prisma/prisma.service';
import request from 'supertest';
import { createProducts, createUser, generateToken } from 'test/utils';

describe('Create Order (E2E)', () => {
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

  test('[POST] /order', async () => {
    const user = await createUser(prisma);
    const accessToken = generateToken(jwt, user);
    const [product1, product2] = await createProducts(prisma);

    const response = await request(app.getHttpServer())
      .post('/order')
      .set('Authorization', `Bearer ${accessToken}`)
      .send([
        {
          productId: product1.id,
          quantity: 1,
        },
        {
          productId: product2.id,
          quantity: 2,
        },
      ]);

    expect(response.statusCode).toBe(201);

    const body = response.body as { id: string };

    const orderOnDatabase = await prisma.order.findUnique({
      where: {
        id: body.id,
      },
    });

    expect(orderOnDatabase).toBeTruthy();
  });
});
