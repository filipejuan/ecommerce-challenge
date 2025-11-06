import { Module } from '@nestjs/common';
import { CreateProduct } from './create-product.controller';
import { GetProduct } from './get-product.controller';
import { ListProducts } from './list-products.controller';
import { UpdateProduct } from './update-product.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { ListFeaturedProducts } from 'src/controllers/product/list-featured-products.controller';

@Module({
  controllers: [
    CreateProduct,
    GetProduct,
    ListProducts,
    ListFeaturedProducts,
    UpdateProduct,
  ],
  providers: [PrismaService],
})
export class ProductModule {}
