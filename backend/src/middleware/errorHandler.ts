import { Request, Response, NextFunction } from 'express'

interface ErrorResponse {
  success: boolean
  message: string
  error?: any
  stack?: string
}

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const statusCode = err.statusCode || 500
  
  const errorResponse: ErrorResponse = {
    success: false,
    message: err.message || 'Internal Server Error',
  }

  if (process.env.NODE_ENV === 'development') {
    errorResponse.error = err
    errorResponse.stack = err.stack
  }

  console.error(`❌ Error: ${err.message}`)
  
  res.status(statusCode).json(errorResponse)
}

export class AppError extends Error {
  statusCode: number
  isOperational: boolean

  constructor(message: string, statusCode: number = 500) {
    super(message)
    this.statusCode = statusCode
    this.isOperational = true

    Error.captureStackTrace(this, this.constructor)
  }
}
