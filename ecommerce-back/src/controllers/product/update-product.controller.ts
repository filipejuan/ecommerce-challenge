import { Body, Controller, Param, Patch, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RoleAccessGuard } from 'src/auth/role-access.guard';
import { Role } from 'src/auth/roles.decorator';
import { createProductBodySchema } from 'src/controllers/product/create-product.controller';
import { ZodValidationPipe } from 'src/pipes/zod-validation.pipe';
import { PrismaService } from 'src/prisma/prisma.service';
import { z } from 'zod';

const updateProductBodySchema = createProductBodySchema.partial();

const updateBodyValidationPipe = new ZodValidationPipe(updateProductBodySchema);

type UpdateProductBodySchema = z.infer<typeof updateProductBodySchema>;

@Controller('/product')
@UseGuards(JwtAuthGuard, RoleAccessGuard)
export class UpdateProduct {
  constructor(private prisma: PrismaService) {}

  @Patch('/:id')
  @Role('MANAGER')
  async updateProduct(
    @Param('id') id: string,
    @Body(updateBodyValidationPipe) data: UpdateProductBodySchema,
  ) {
    const product = await this.prisma.product.update({
      where: { id },
      data,
    });

    return product;
  }
}
