import { Router, Request, Response } from 'express'
import { authenticate, authorize } from '../middleware/auth'

const router = Router()

// Mock asset data
const assets = [
  {
    id: 'T1',
    name: 'Power Transformer T1',
    type: 'transformer',
    voltage: 400,
    current: 1250,
    temperature: 68.5,
    status: 'normal',
    healthIndex: 92,
    position: { x: 0, y: 3.5, z: 0 },
    metadata: {
      manufacturer: 'ABB',
      installDate: '2018-03-15',
      lastMaintenance: '2024-11-01',
      rating: '315 MVA'
    }
  },
  {
    id: 'T2',
    name: 'Power Transformer T2',
    type: 'transformer',
    voltage: 401,
    current: 1320,
    temperature: 82.3,
    status: 'warning',
    healthIndex: 78,
    position: { x: 20, y: 3.5, z: 0 },
    metadata: {
      manufacturer: 'Siemens',
      installDate: '2017-08-22',
      lastMaintenance: '2024-10-15',
      rating: '315 MVA'
    }
  },
  {
    id: 'CB1',
    name: 'Circuit Breaker CB1',
    type: 'breaker',
    voltage: 220,
    current: 850,
    temperature: 45.2,
    status: 'normal',
    healthIndex: 95,
    sf6Pressure: 6.2,
    position: { x: -10, y: 2, z: 5 }
  },
]

// GET all assets
router.get('/', authenticate, async (req: Request, res: Response) => {
  res.json({
    success: true,
    count: assets.length,
    data: assets
  })
})

// GET asset by ID
router.get('/:id', authenticate, async (req: Request, res: Response) => {
  const asset = assets.find(a => a.id === req.params.id)
  
  if (!asset) {
    return res.status(404).json({
      success: false,
      message: 'Asset not found'
    })
  }

  res.json({
    success: true,
    data: asset
  })
})

// UPDATE asset
router.put('/:id', authenticate, authorize('admin', 'operator'), async (req: Request, res: Response) => {
  const assetIndex = assets.findIndex(a => a.id === req.params.id)
  
  if (assetIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Asset not found'
    })
  }

  assets[assetIndex] = { ...assets[assetIndex], ...req.body }

  res.json({
    success: true,
    message: 'Asset updated successfully',
    data: assets[assetIndex]
  })
})

// GET asset health history
router.get('/:id/health', authenticate, async (req: Request, res: Response) => {
  // Mock health history data
  const healthHistory = Array.from({ length: 24 }, (_, i) => ({
    timestamp: Date.now() - (23 - i) * 3600000,
    healthIndex: 85 + Math.random() * 10,
    temperature: 65 + Math.random() * 15,
    vibration: 0.5 + Math.random() * 0.5
  }))

  res.json({
    success: true,
    assetId: req.params.id,
    data: healthHistory
  })
})

export default router
