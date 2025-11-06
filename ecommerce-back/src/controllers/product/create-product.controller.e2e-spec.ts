import { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { Server } from 'http';
import { AppModule } from 'src/app.module';
import { PrismaService } from 'src/prisma/prisma.service';
import request from 'supertest';
import { createUser, generateToken } from 'test/utils';

describe('Create Product (E2E)', () => {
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

  test('[POST] /product', async () => {
    const user = await createUser(prisma, { role: 'ADMIN' });
    const accessToken = generateToken(jwt, user);

    const response = await request(app.getHttpServer())
      .post('/product')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        name: 'Product Test',
        description: 'Description Test',
        image: 'image_1',
        price: 10,
        stock: 10,
      });

    expect(response.statusCode).toBe(201);

    const body = response.body as { id: string };

    const productOnDatabase = await prisma.product.findUnique({
      where: {
        id: body.id,
      },
    });

    expect(productOnDatabase).toBeTruthy();
  });
});
