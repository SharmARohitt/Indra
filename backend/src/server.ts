import express, { Application, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import morgan from 'morgan'
import dotenv from 'dotenv'
import { createServer } from 'http'
import { Server as SocketIOServer } from 'socket.io'

// Import routes
import assetRoutes from './routes/assetRoutes'
import authRoutes from './routes/authRoutes'
import simulationRoutes from './routes/simulationRoutes'
import analyticsRoutes from './routes/analyticsRoutes'
import healthRoutes from './routes/healthRoutes'

// Import middleware
import { errorHandler } from './middleware/errorHandler'
import { rateLimiter } from './middleware/rateLimiter'

// Import services
import { initializeWebSocket } from './websocket/websocketServer'
import { startSCADASimulation } from './services/scadaSimulation'

dotenv.config()

const app: Application = express()
const httpServer = createServer(app)
const PORT = process.env.PORT || 5001

// Middleware
app.use(helmet())
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}))
app.use(compression())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev'))

// Apply rate limiting
app.use('/api', rateLimiter)

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    service: 'INDRA Backend API'
  })
})

// API Routes
app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/assets', assetRoutes)
app.use('/api/v1/simulation', simulationRoutes)
app.use('/api/v1/analytics', analyticsRoutes)
app.use('/api/v1/health', healthRoutes)

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  })
})

// Error Handler
app.use(errorHandler)

// Initialize WebSocket Server
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
})

initializeWebSocket(io)

// Start SCADA Data Simulation
startSCADASimulation(io)

// Start Server
httpServer.listen(PORT, () => {
  console.log(`🚀 INDRA Backend Server running on port ${PORT}`)
  console.log(`📡 WebSocket server initialized`)
  console.log(`🔄 SCADA simulation active`)
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`)
})

export default app
