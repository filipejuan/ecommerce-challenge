import { INestApplication } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { Server } from 'http';
import { AppModule } from 'src/app.module';
import { PrismaService } from 'src/prisma/prisma.service';
import request from 'supertest';
import { createUser, generateToken } from 'test/utils';

describe('Create Account (E2E)', () => {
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

  test('[POST] /account', async () => {
    const user = await createUser(prisma, { role: 'ADMIN' });
    const accessToken = generateToken(jwt, user);

    const response = await request(app.getHttpServer())
      .post('/account/admin')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        name: 'test',
        email: 'test_admin@example.com',
        document: '11111111',
        password: '123456',
        role: 'ADMIN',
      });

    expect(response.statusCode).toBe(201);

    const userOnDatabase = await prisma.user.findUnique({
      where: {
        email: 'test@example.com',
      },
    });

    expect(userOnDatabase).toBeTruthy();
  });
});
