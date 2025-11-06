import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Server } from 'http';
import { AppModule } from 'src/app.module';
import { PrismaService } from 'src/prisma/prisma.service';
import request from 'supertest';

describe('Get Product (E2E)', () => {
  let app: INestApplication<Server>;
  let prisma: PrismaService;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    prisma = moduleRef.get(PrismaService);

    await app.init();
  });

  test('[GET] /product/:id', async () => {
    const product = await prisma.product.create({
      data: {
        name: 'Product',
        description: 'product',
        image: '',
        price: 10,
        stock: 10,
      },
    });

    const response = await request(app.getHttpServer())
      .get(`/product/${product.id}`)
      .send();

    expect(response.statusCode).toBe(200);
    expect(response.body).toMatchObject({
      id: product.id,
      name: product.name,
    });
  });
});
