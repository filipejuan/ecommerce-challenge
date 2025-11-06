import {
  Body,
  ConflictException,
  Controller,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ZodValidationPipe } from 'src/pipes/zod-validation.pipe';
import { PrismaService } from 'src/prisma/prisma.service';
import { hash } from 'bcryptjs';
import { z } from 'zod';
import { Role as PrismaRole } from '@prisma/client';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RoleAccessGuard } from 'src/auth/role-access.guard';
import { Role } from 'src/auth/roles.decorator';

export const createAccountBodySchema = z.object({
  name: z.string(),
  email: z.email(),
  document: z.string(),
  password: z.string(),
  role: z.enum(Object.values(PrismaRole)).optional().default('USER'),
});

const createAccountValidationPipe = new ZodValidationPipe(
  createAccountBodySchema,
);

type CreateAccountBodySchema = z.infer<typeof createAccountBodySchema>;

@Controller('/account/admin')
@UseGuards(JwtAuthGuard, RoleAccessGuard)
export class CreateAdminAccount {
  constructor(private prisma: PrismaService) {}

  @Post()
  @Role('ADMIN')
  async createAdminUser(
    @Body(createAccountValidationPipe) user: CreateAccountBodySchema,
  ) {
    const { name, email, document, password, role } = user;

    const userWithSameEmail = await this.prisma.user.findUnique({
      where: { email },
    });

    if (userWithSameEmail) {
      throw new ConflictException(
        'User with same e-mail address already exists.',
      );
    }

    const hashedPassword = await hash(password, 8);

    await this.prisma.user.create({
      data: {
        name,
        email,
        document,
        role,
        password: hashedPassword,
      },
    });
  }
}
