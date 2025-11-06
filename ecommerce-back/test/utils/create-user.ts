import { PrismaService } from 'src/prisma/prisma.service';
import { hash } from 'bcryptjs';

export async function createUser(prisma: PrismaService, overrides = {}) {
  const password = await hash('123456', 8);
  return prisma.user.create({
    data: {
      name: 'Test User',
      email: 'test@example.com',
      document: '11111111',
      password,
      ...overrides,
    },
  });
}
