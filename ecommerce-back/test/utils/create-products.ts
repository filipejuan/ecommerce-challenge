import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';

export async function createProducts(prisma: PrismaService) {
  const [p1, p2] = await Promise.all([
    prisma.product.create({
      data: {
        name: 'Product 1',
        description: 'Description Test',
        image: 'image',
        price: new Prisma.Decimal(49.9),
        stock: 10,
      },
    }),
    prisma.product.create({
      data: {
        name: 'Product 2',
        description: 'Description Test',
        image: 'image',
        price: new Prisma.Decimal(60.0),
        stock: 10,
      },
    }),
  ]);
  return [p1, p2];
}
