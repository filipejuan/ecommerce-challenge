import { JwtService } from '@nestjs/jwt';
import { User } from '@prisma/client';

export function generateToken(jwt: JwtService, user: User) {
  return jwt.sign({ userId: user.id, role: user.role });
}
