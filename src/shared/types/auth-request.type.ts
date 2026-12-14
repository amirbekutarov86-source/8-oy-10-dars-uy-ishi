import type { Request } from 'express';
import type { JwtPayload } from '../interfaces';

export type AuthRequest = Request & { user?: JwtPayload };
