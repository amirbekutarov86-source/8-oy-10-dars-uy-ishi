import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { JwtPayload } from '../../shared/interfaces';
import type { AuthRequest } from '../../shared/types';

/** @CurrentUser() — AuthGuard qo'ygan token ma'lumotlarini beradi */
export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext): JwtPayload => {
  return ctx.switchToHttp().getRequest<AuthRequest>().user as JwtPayload;
});
