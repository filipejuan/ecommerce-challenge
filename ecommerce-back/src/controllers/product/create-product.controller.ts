import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RoleAccessGuard } from 'src/auth/role-access.guard';
import { Role } from 'src/auth/roles.decorator';
import { ZodValidationPipe } from 'src/pipes/zod-validation.pipe';
import { PrismaService } from 'src/prisma/prisma.service';
import { z } from 'zod';

export const createProductBodySchema = z.object({
  name: z.string(),
  description: z.string(),
  image: z.string(),
  price: z.number().positive(),
  stock: z.number().positive(),
});

const createBodyValidationPipe = new ZodValidationPipe(createProductBodySchema);

type CreateProductBodySchema = z.infer<typeof createProductBodySchema>;

@Controller('/product')
@UseGuards(JwtAuthGuard, RoleAccessGuard)
export class CreateProduct {
  constructor(private prisma: PrismaService) {}

  @Post()
  @Role('ADMIN')
  async createProduct(
    @Body(createBodyValidationPipe) data: CreateProductBodySchema,
  ) {
    const { name, description, image, price, stock } = data;

    const product = await this.prisma.product.create({
      data: {
        name,
        description,
        image,
        price,
        stock,
      },
    });

    return product;
  }
}
