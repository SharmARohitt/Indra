import { Router, Request, Response } from 'express'
import { sign } from 'jsonwebtoken'
import bcrypt from 'bcryptjs'
import { authLimiter } from '../middleware/rateLimiter'

const router = Router()

// Mock user database
const users = [
  {
    id: '1',
    username: 'admin',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password: password
    email: 'admin@indra.com',
    role: 'admin' as const,
    fullName: 'System Administrator'
  },
  {
    id: '2',
    username: 'operator',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password: password
    email: 'operator@indra.com',
    role: 'operator' as const,
    fullName: 'Control Operator'
  }
]

// POST login
router.post('/login', authLimiter, async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required'
      })
    }

    const user = users.find(u => u.username === username)

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    const isValidPassword = await bcrypt.compare(password, user.password)

    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    // Mock token for demo purposes
    const token = `mock_jwt_token_${user.id}_${Date.now()}`

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
          fullName: user.fullName
        }
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Authentication failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    })
  }
})

// POST register (admin only)
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { username, password, email, role, fullName } = req.body

    if (!username || !password || !email) {
      return res.status(400).json({
        success: false,
        message: 'Username, password, and email are required'
      })
    }

    const existingUser = users.find(u => u.username === username)

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Username already exists'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = {
      id: String(users.length + 1),
      username,
      password: hashedPassword,
      email,
      role: role || 'viewer',
      fullName: fullName || username
    }

    users.push(newUser)

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    })
  }
})

export default router
