# INDRA API Documentation

## Base URLs

- **Backend API**: `http://localhost:5000/api/v1`
- **ML Service**: `http://localhost:8000/api`

---

## Authentication

All protected endpoints require JWT authentication.

### Headers
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

---

## Backend API Endpoints

### Authentication

#### POST `/api/v1/auth/login`
Login to get JWT token

**Request Body:**
```json
{
  "username": "admin",
  "password": "password"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "1",
      "username": "admin",
      "email": "admin@indra.com",
      "role": "admin",
      "fullName": "System Administrator"
    }
  }
}
```

#### POST `/api/v1/auth/register`
Register new user (requires admin role)

**Request Body:**
```json
{
  "username": "newuser",
  "password": "password123",
  "email": "user@example.com",
  "role": "operator",
  "fullName": "New User"
}
```

---

### Assets

#### GET `/api/v1/assets`
Get all substation assets

**Response:**
```json
{
  "success": true,
  "count": 48,
  "data": [
    {
      "id": "T1",
      "name": "Power Transformer T1",
      "type": "transformer",
      "voltage": 400.5,
      "current": 1250.3,
      "temperature": 68.5,
      "status": "normal",
      "healthIndex": 92,
      "position": { "x": 0, "y": 3.5, "z": 0 }
    }
  ]
}
```

#### GET `/api/v1/assets/:id`
Get specific asset details

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "T1",
    "name": "Power Transformer T1",
    "type": "transformer",
    "voltage": 400.5,
    "current": 1250.3,
    "temperature": 68.5,
    "status": "normal",
    "healthIndex": 92,
    "metadata": {
      "manufacturer": "ABB",
      "installDate": "2018-03-15",
      "rating": "315 MVA"
    }
  }
}
```

#### GET `/api/v1/assets/:id/health`
Get asset health history

**Response:**
```json
{
  "success": true,
  "assetId": "T1",
  "data": [
    {
      "timestamp": 1705420800000,
      "healthIndex": 92.5,
      "temperature": 67.2,
      "vibration": 0.45
    }
  ]
}
```

---

### Simulation

#### GET `/api/v1/simulation/scenarios`
Get available simulation scenarios

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "short-circuit",
      "name": "Short Circuit Fault",
      "type": "short-circuit",
      "duration": 10000
    }
  ]
}
```

#### POST `/api/v1/simulation/start`
Start a fault simulation

**Request Body:**
```json
{
  "scenarioId": "short-circuit",
  "parameters": {
    "location": "Busbar 1",
    "severity": "high"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Simulation started",
  "data": {
    "simulationId": "sim_1705420800000",
    "scenario": "Short Circuit Fault",
    "status": "running",
    "startTime": "2025-01-16T12:00:00.000Z",
    "estimatedDuration": 10000
  }
}
```

#### GET `/api/v1/simulation/status/:simulationId`
Get simulation status

---

### Analytics

#### GET `/api/v1/analytics/predictions`
Get ML-driven failure predictions

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "assetId": "T2",
      "predictionType": "failure",
      "probability": 0.68,
      "timeframe": "30 days",
      "confidence": 0.85,
      "recommendations": [
        "Schedule oil quality analysis",
        "Check cooling system"
      ]
    }
  ]
}
```

#### GET `/api/v1/analytics/dashboard`
Get dashboard analytics

**Response:**
```json
{
  "success": true,
  "data": {
    "totalAssets": 48,
    "activeAssets": 46,
    "criticalAlerts": 2,
    "warningAlerts": 5,
    "averageHealthIndex": 87.3,
    "systemEfficiency": 94.2
  }
}
```

---

## ML Service Endpoints

### Health Check

#### GET `/health`
Check ML service health

**Response:**
```json
{
  "status": "healthy",
  "models_loaded": {
    "anomaly_detector": true,
    "failure_predictor": true,
    "health_calculator": true
  }
}
```

---

### Predictions

#### POST `/api/predict/failure`
Predict asset failure probability

**Request Body:**
```json
{
  "assetId": "T2",
  "historicalData": [
    {
      "timestamp": 1705420800000,
      "temperature": 75.5,
      "vibration": 0.8,
      "current": 1300
    }
  ],
  "timeframe": 30
}
```

**Response:**
```json
{
  "success": true,
  "assetId": "T2",
  "prediction": {
    "probability": 0.68,
    "confidence": 0.85,
    "timeframe": "30 days",
    "risk_level": "medium",
    "factors": [
      "Elevated average temperature",
      "Rising temperature trend"
    ],
    "recommendations": [
      "Schedule inspection within 7 days",
      "Increase monitoring frequency"
    ]
  }
}
```

#### POST `/api/detect/anomalies`
Detect anomalies in asset data

**Request Body:**
```json
{
  "assetId": "T1",
  "dataPoints": [
    {
      "timestamp": 1705420800000,
      "temperature": 85.5,
      "voltage": 405.2,
      "current": 1250
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "assetId": "T1",
  "anomalies": [
    {
      "index": 0,
      "timestamp": "2025-01-16T12:00:00.000Z",
      "type": "temperature",
      "value": 85.5,
      "score": 0.825,
      "severity": "high"
    }
  ]
}
```

#### POST `/api/calculate/health-index`
Calculate asset health index

**Request Body:**
```json
{
  "assetId": "T1",
  "metrics": {
    "temperature": 68.5,
    "vibration": 0.5,
    "oilQuality": 85,
    "loadFactor": 75
  }
}
```

**Response:**
```json
{
  "success": true,
  "assetId": "T1",
  "healthIndex": {
    "healthIndex": 92.3,
    "status": "excellent",
    "condition": "normal",
    "breakdown": {
      "temperature": 95.0,
      "vibration": 90.0,
      "oilQuality": 85.0,
      "loadFactor": 100.0
    },
    "recommendations": [
      "Asset in good condition - continue monitoring"
    ]
  }
}
```

---

## WebSocket Events

### Connection
```javascript
const socket = io('http://localhost:5000')

socket.on('connection_established', (data) => {
  console.log('Connected:', data)
})
```

### SCADA Updates
```javascript
socket.on('scada_update', (data) => {
  console.log('SCADA Data:', data)
  // data.timestamp
  // data.data[] - array of asset readings
})
```

### Real-time Alerts
```javascript
socket.on('alert', (alert) => {
  console.log('Alert:', alert)
  // alert.assetId
  // alert.severity
  // alert.message
})
```

### Asset Subscription
```javascript
socket.emit('subscribe_asset', { assetId: 'T1' })

socket.on('asset_update', (update) => {
  console.log('Asset Update:', update)
})
```

---

## Error Responses

All endpoints return errors in this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

### Common Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Internal Server Error

---

## Rate Limiting

API endpoints are rate-limited:
- **Default**: 100 requests per 15 minutes
- **Auth endpoints**: 5 requests per 15 minutes

---

**API Version**: 1.0.0  
**Last Updated**: January 2025
