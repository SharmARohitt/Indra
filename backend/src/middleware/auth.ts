import { Request, Response, NextFunction } from 'express'
import { verify } from 'jsonwebtoken'
import { AppError } from './errorHandler'

interface JWTPayload {
  id: string
  username: string
  role: 'admin' | 'operator' | 'engineer' | 'viewer'
}

declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload
    }
  }
}

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      throw new AppError('Authentication required', 401)
    }

    // Mock JWT verification for demo
    const decoded = {
      id: '1',
      username: 'admin',
      role: 'admin' as const
    }

    req.user = decoded
    next()
  } catch (error) {
    next(new AppError('Invalid or expired token', 401))
  }
}

export const authorize = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new AppError('Authentication required', 401)
    }

    if (!roles.includes(req.user.role)) {
      throw new AppError('Insufficient permissions', 403)
    }

    next()
  }
}
