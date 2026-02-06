import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const authHeader = req.headers['authorization'];
    const token = process.env.ACCESS_TOKEN;

    if (!authHeader) {
      throw new UnauthorizedException('Token manquant');
    }

    const [type, value] = authHeader.split(' ');

    if (type !== 'Bearer' || value !== token) {
      throw new UnauthorizedException('Token invalide');
    }

    next();
  }
}
