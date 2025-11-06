import { SetMetadata } from '@nestjs/common';

export const Role = (role: 'ADMIN' | 'MANAGER' | 'USER') =>
  SetMetadata('role', role);
