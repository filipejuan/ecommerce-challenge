import { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { Server } from 'http';
import { AppModule } from 'src/app.module';
import { PrismaService } from 'src/prisma/prisma.service';
import request from 'supertest';
import { createUser, generateToken } from 'test/utils';

describe('Update Account (E2E)', () => {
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

  test('[PATCH] /account', async () => {
    const user = await createUser(prisma);
    const accessToken = generateToken(jwt, user);

    const response = await request(app.getHttpServer())
      .patch('/account')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ name: 'test updated' });

    expect(response.statusCode).toBe(200);
    expect(response.body).toMatchObject({
      ...user,
      name: 'test updated',
      createdAt: user.createdAt.toISOString(),
    });
  });
});
