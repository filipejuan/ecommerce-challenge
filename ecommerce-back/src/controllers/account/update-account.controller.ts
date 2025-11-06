import { Body, Controller, Patch, UseGuards } from '@nestjs/common';
import { ZodValidationPipe } from 'src/pipes/zod-validation.pipe';
import { PrismaService } from 'src/prisma/prisma.service';
import { z } from 'zod';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { CurrentUser } from 'src/auth/current-user-decorator';
import type { TokenSchema } from 'src/auth/jwt.strategy';
import { createAccountBodySchema } from 'src/controllers/account/create-account.controller';

const updateAccountBodySchema = createAccountBodySchema.partial();

const updateBodyValidationPipe = new ZodValidationPipe(updateAccountBodySchema);

type UpdateAccountBodySchema = z.infer<typeof updateAccountBodySchema>;

@Controller('/account')
@UseGuards(JwtAuthGuard)
export class UpdateAccount {
  constructor(private prisma: PrismaService) {}

  @Patch()
  async updateCurrentUser(
    @Body(updateBodyValidationPipe) data: UpdateAccountBodySchema,
    @CurrentUser() user: TokenSchema,
  ) {
    const newUser = await this.prisma.user.update({
      where: { id: user.userId },
      data,
    });

    return newUser;
  }
}
