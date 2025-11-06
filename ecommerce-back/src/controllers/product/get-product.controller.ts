import { Controller, Get, Param } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Controller('/product')
export class GetProduct {
  constructor(private prisma: PrismaService) {}

  @Get('/:id')
  async getProduct(@Param('id') id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });
    return product;
  }
}
