import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Server } from 'http';
import { AppModule } from 'src/app.module';
import { PrismaService } from 'src/prisma/prisma.service';
import request from 'supertest';

describe('List Products (E2E)', () => {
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

  test('[GET] /product', async () => {
    await prisma.product.createMany({
      data: [
        {
          name: 'Product 1',
          description: 'Product 1',
          image: '',
          price: 10,
          stock: 10,
        },
        {
          name: 'Product 2',
          description: 'Product 2',
          image: '',
          price: 10,
          stock: 10,
        },
        {
          name: 'Product 3',
          description: 'Product 3',
          image: '',
          price: 10,
          stock: 10,
        },
      ],
    });

    const response = await request(app.getHttpServer()).get('/product').send();

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      products: [
        expect.objectContaining({ name: 'Product 1' }),
        expect.objectContaining({ name: 'Product 2' }),
        expect.objectContaining({ name: 'Product 3' }),
      ],
    });
  });
});
