import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Server } from 'http';
import { AppModule } from 'src/app.module';
import { PrismaService } from 'src/prisma/prisma.service';
import request from 'supertest';
import { createUser } from 'test/utils';

describe('Authentication Controller (E2E)', () => {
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

  test('[POST] /auth', async () => {
    const user = await createUser(prisma);

    const response = await request(app.getHttpServer()).post('/auth').send({
      email: user.email,
      password: '123456',
    });

    const body = response.body as { accessToken: string };

    expect(response.statusCode).toBe(201);
    expect(typeof body.accessToken).toBe('string');
  });
});
