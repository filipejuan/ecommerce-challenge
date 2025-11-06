import { Controller, Get, Query } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { ZodValidationPipe } from 'src/pipes/zod-validation.pipe';
import { PrismaService } from 'src/prisma/prisma.service';
import { z } from 'zod';

const querySchema = z.object({
  page: z
    .string()
    .optional()
    .default('1')
    .transform(Number)
    .pipe(z.number().min(1)),
  search: z.string().optional(),
});

const queryValidationPipe = new ZodValidationPipe(querySchema);

type QuerySchema = z.infer<typeof querySchema>;

@Controller('/product')
export class ListProducts {
  constructor(private prisma: PrismaService) {}

  @Get()
  async listProducts(@Query(queryValidationPipe) query: QuerySchema) {
    const { page, search } = query;
    const perPage = 20;

    const where = search
      ? {
          OR: [
            {
              name: {
                contains: search,
                mode: Prisma.QueryMode.insensitive,
              },
            },
            {
              description: {
                contains: search,
                mode: Prisma.QueryMode.insensitive,
              },
            },
          ],
        }
      : {};

    const products = await this.prisma.product.findMany({
      take: perPage,
      where,
      skip: (page - 1) * perPage,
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
