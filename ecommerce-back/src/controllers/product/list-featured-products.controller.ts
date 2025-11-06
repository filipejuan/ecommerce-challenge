import { Controller, Get } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Controller('/featured-products')
export class ListFeaturedProducts {
  constructor(private prisma: PrismaService) {}

  @Get()
  async listProducts() {
    const products = await this.prisma.product.findMany({
      take: 3,
      where: { featured: true },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        image: true,
        price: true,
        stock: true,
      },
    });
    return { products };
  }
}
