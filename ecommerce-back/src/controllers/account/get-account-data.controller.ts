import { Controller, Get, UseGuards } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { CurrentUser } from 'src/auth/current-user-decorator';
import type { TokenSchema } from 'src/auth/jwt.strategy';

@Controller('/account')
@UseGuards(JwtAuthGuard)
export class GetAccountData {
  constructor(private prisma: PrismaService) {}

  @Get()
  async getCurrentUser(@CurrentUser() user: TokenSchema) {
    const currentUser = await this.prisma.user.findUnique({
      where: { id: user.userId },
    });
    return currentUser;
  }
}
