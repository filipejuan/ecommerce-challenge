import { Module } from '@nestjs/common';
import { CreateAccount } from './create-account.controller';
import { GetAccountData } from './get-account-data.controller';
import { UpdateAccount } from './update-account.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateAdminAccount } from './create-admin-account.controller';

@Module({
  controllers: [
    CreateAccount,
    CreateAdminAccount,
    GetAccountData,
    UpdateAccount,
  ],
  providers: [PrismaService],
})
export class AccountModule {}
