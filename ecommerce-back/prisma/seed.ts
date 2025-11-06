import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.product.count();
  if (existing > 0) return;

  await prisma.product.createMany({
    data: [
      {
        name: 'Cadeira Gamer',
        description: 'Cadeira gamer',
        image: '/static/images/chair_1.png',
        price: 699.99,
        stock: 50,
      },
      {
        name: 'Cadeira Gamer',
        description: 'Cadeira gamer',
        image: '/static/images/chair_2.png',
        price: 999.99,
        stock: 50,
        featured: true,
      },
      {
        name: 'Headset Gamer',
        description: 'Headset gamer',
        image: '/static/images/headset_1.png',
        price: 89.99,
        stock: 50,
      },
      {
        name: 'Headset Gamer',
        description: 'Headset gamer',
        image: '/static/images/headset_2.png',
        price: 119.99,
        stock: 50,
      },
      {
        name: 'Teclado Gamer',
        description: 'Teclado gamer',
        image: '/static/images/keyboard_1.png',
        price: 99.99,
        stock: 50,
      },
      {
        name: 'Teclado Gamer',
        description: 'Teclado gamer',
        image: '/static/images/keyboard_2.png',
        price: 149.99,
        stock: 50,
        featured: true,
      },
      {
        name: 'Monitor Gamer',
        description: 'Monitor gamer',
        image: '/static/images/monitor_1.png',
        price: 799.9,
        stock: 50,
      },
      {
        name: 'Monitor Gamer',
        description: 'Monitor gamer',
        image: '/static/images/monitor_2.png',
        price: 1299.9,
        stock: 50,
        featured: true,
      },
      {
        name: 'Mouse Gamer',
        description: 'Mouse gamer',
        image: '/static/images/mouse_1.png',
        price: 129.99,
        stock: 50,
      },
      {
        name: 'Mouse Gamer',
        description: 'Mouse gamer',
        image: '/static/images/mouse_2.png',
        price: 99.99,
        stock: 50,
      },
    ],
  });
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });
