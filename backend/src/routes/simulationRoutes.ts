import { Router, Request, Response } from 'express'
import { authenticate } from '../middleware/auth'

const router = Router()

// Mock simulation scenarios
const scenarios = [
  {
    id: 'short-circuit',
    name: 'Short Circuit Fault',
    type: 'short-circuit',
    duration: 10000,
  },
  {
    id: 'overload',
    name: 'Transformer Overload',
    type: 'overload',
    duration: 30000,
  },
  {
    id: 'heating',
    name: 'Transformer Heating',
    type: 'transformer-heating',
    duration: 60000,
  },
  {
    id: 'breaker-failure',
    name: 'Circuit Breaker Failure',
    type: 'breaker-failure',
    duration: 15000,
  },
]

// GET all scenarios
router.get('/scenarios', authenticate, async (req: Request, res: Response) => {
  res.json({
    success: true,
    data: scenarios
  })
})

// POST start simulation
router.post('/start', authenticate, async (req: Request, res: Response) => {
  const { scenarioId, parameters } = req.body

  const scenario = scenarios.find(s => s.id === scenarioId)

  if (!scenario) {
    return res.status(404).json({
      success: false,
      message: 'Scenario not found'
    })
  }

  // Mock simulation execution
  const simulationId = `sim_${Date.now()}`

  res.json({
    success: true,
    message: 'Simulation started',
    data: {
      simulationId,
      scenario: scenario.name,
      status: 'running',
      startTime: new Date().toISOString(),
      estimatedDuration: scenario.duration
    }
  })
})

// GET simulation status
router.get('/status/:simulationId', authenticate, async (req: Request, res: Response) => {
  const { simulationId } = req.params

  // Mock simulation status
  res.json({
    success: true,
    data: {
      simulationId,
      status: 'completed',
      progress: 100,
      events: [
        { timestamp: '00:00', event: 'Simulation started' },
        { timestamp: '00:02', event: 'Fault injected' },
        { timestamp: '00:05', event: 'Protection activated' },
        { timestamp: '00:07', event: 'Fault cleared' },
        { timestamp: '00:10', event: 'System stabilized' }
      ]
    }
  })
})

export default router
