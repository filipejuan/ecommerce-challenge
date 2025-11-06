import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { TokenSchema } from 'src/auth/jwt.strategy';
import type { Request } from 'express';

export const CurrentUser = createParamDecorator(
  (_: never, context: ExecutionContext) => {
    const request = context.switchToHttp().getRequest<Request>();
    return request.user as TokenSchema;
  },
);
