import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { User } from '@prisma/client';
import type { Request } from 'express';

interface AuthenticatedRequest extends Request {
  user: User;
}

@Injectable()
export class RoleAccessGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRole = this.reflector.get<'ADMIN' | 'MANAGER' | 'USER'>(
      'role',
      context.getHandler(),
    );
    if (!requiredRole) return true;

    const { user } = context.switchToHttp().getRequest<AuthenticatedRequest>();
    if (!user) throw new ForbiddenException('Unauthenticated user.');

    const rolePriority = {
      USER: 1,
      MANAGER: 2,
      ADMIN: 3,
    };

    const userLevel = rolePriority[user.role];
    const requiredLevel = rolePriority[requiredRole];

    if (userLevel >= requiredLevel) return true;

    throw new ForbiddenException('Access denied: insufficient permission.');
  }
}
