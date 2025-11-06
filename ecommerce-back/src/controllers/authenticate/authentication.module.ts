import { Module } from '@nestjs/common';
import { Authentication } from './authentication.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Module({
  controllers: [Authentication],
  providers: [PrismaService],
})
export class AuthenticationModule {}
