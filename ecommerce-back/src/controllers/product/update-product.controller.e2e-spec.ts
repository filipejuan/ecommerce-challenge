import { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { Server } from 'http';
import { AppModule } from 'src/app.module';
import { PrismaService } from 'src/prisma/prisma.service';
import request from 'supertest';
import { createUser, generateToken } from 'test/utils';

describe('Update Product (E2E)', () => {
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

  test('[PATCH] /product/:id', async () => {
    const user = await createUser(prisma, { role: 'ADMIN' });
    const accessToken = generateToken(jwt, user);

    const product = await prisma.product.create({
      data: {
        name: 'Product',
        description: 'Product',
        image: '',
        price: 10,
        stock: 10,
      },
    });

    const response = await request(app.getHttpServer())
      .patch(`/product/${product.id}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ name: 'Product 6 updated' });

    expect(response.statusCode).toBe(200);
    expect(response.body).toMatchObject({
      id: product.id,
      name: 'Product 6 updated',
    });
  });
});
