import { Injectable } from '@nestjs/common';
import type { OrderMessage } from 'src/microservices/payment-service/payment.controller';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class InventoryService {
  constructor(private prisma: PrismaService) {}

  async processOrderStock(order: OrderMessage): Promise<boolean> {
    return this.prisma.$transaction(async (prisma) => {
      const productIds = order.OrderItem.map((item) => item.productId);
      const products = await prisma.product.findMany({
        where: { id: { in: productIds } },
        select: { id: true, stock: true },
      });

      const productMap = new Map(products.map((p) => [p.id, p.stock]));

      for (const item of order.OrderItem) {
        const stock = productMap.get(item.productId);
        if (stock === undefined || stock < item.quantity) return false;

        await prisma.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      return true;
    });
  }
}
