import { Server as SocketIOServer, Socket } from 'socket.io'

interface ConnectedClient {
  id: string
  userId?: string
  role?: string
  connectedAt: Date
}

const connectedClients: Map<string, ConnectedClient> = new Map()

export const initializeWebSocket = (io: SocketIOServer): void => {
  io.on('connection', (socket: Socket) => {
    console.log(`✅ WebSocket client connected: ${socket.id}`)

    connectedClients.set(socket.id, {
      id: socket.id,
      connectedAt: new Date()
    })

    // Send initial connection success
    socket.emit('connection_established', {
      message: 'Connected to INDRA WebSocket Server',
      clientId: socket.id,
      timestamp: new Date().toISOString()
    })

    // Handle authentication
    socket.on('authenticate', (data: { token: string }) => {
      // In production, verify JWT token here
      console.log(`🔐 Client ${socket.id} authenticated`)
      
      const client = connectedClients.get(socket.id)
      if (client) {
        client.userId = 'mock_user_id'
        client.role = 'operator'
      }

      socket.emit('authenticated', {
        success: true,
        message: 'Authentication successful'
      })
    })

    // Handle asset subscription
    socket.on('subscribe_asset', (data: { assetId: string }) => {
      const room = `asset_${data.assetId}`
      socket.join(room)
      console.log(`📡 Client ${socket.id} subscribed to ${data.assetId}`)

      socket.emit('subscribed', {
        assetId: data.assetId,
        message: 'Successfully subscribed to asset updates'
      })
    })

    // Handle asset unsubscription
    socket.on('unsubscribe_asset', (data: { assetId: string }) => {
      const room = `asset_${data.assetId}`
      socket.leave(room)
      console.log(`📡 Client ${socket.id} unsubscribed from ${data.assetId}`)
    })

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log(`❌ WebSocket client disconnected: ${socket.id}`)
      connectedClients.delete(socket.id)
    })

    // Handle errors
    socket.on('error', (error) => {
      console.error(`⚠️ WebSocket error from ${socket.id}:`, error)
    })
  })

  console.log('📡 WebSocket server initialized')
}

export const broadcastSCADAData = (io: SocketIOServer, data: any): void => {
  io.emit('scada_update', data)
}

export const broadcastAlert = (io: SocketIOServer, alert: any): void => {
  io.emit('alert', alert)
}

export const sendAssetUpdate = (io: SocketIOServer, assetId: string, data: any): void => {
  io.to(`asset_${assetId}`).emit('asset_update', {
    assetId,
    data,
    timestamp: new Date().toISOString()
  })
}

export const getConnectedClientsCount = (): number => {
  return connectedClients.size
}
