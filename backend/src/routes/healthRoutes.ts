import { Router, Request, Response } from 'express'

const router = Router()

router.get('/', (req: Request, res: Response) => {
  res.json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'INDRA Backend API',
    version: '1.0.0',
    uptime: process.uptime()
  })
})

export default router
