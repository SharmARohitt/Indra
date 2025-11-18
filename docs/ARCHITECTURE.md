# INDRA System Architecture

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      CLIENT LAYER                            │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Next.js Frontend (React + Three.js)                 │   │
│  │  - Landing Page with FloatingLines animation         │   │
│  │  - 3D Digital Twin Visualization                     │   │
│  │  - Operations Dashboard                              │   │
│  │  - Fault Simulation Interface                        │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↓ HTTP/WebSocket
┌─────────────────────────────────────────────────────────────┐
│                   APPLICATION LAYER                          │
│  ┌──────────────────┐          ┌─────────────────────────┐  │
│  │  Node.js Backend │←────────→│  Python ML Service      │  │
│  │  (Express)       │   HTTP   │  (FastAPI)              │  │
│  │                  │          │                         │  │
│  │  - REST API      │          │  - Anomaly Detection    │  │
│  │  - WebSocket     │          │  - Failure Prediction   │  │
│  │  - SCADA Sim     │          │  - Health Index Calc    │  │
│  │  - Auth/RBAC     │          │  - ML Models (LSTM,     │  │
│  └──────────────────┘          │    XGBoost, RF)         │  │
│                                 └─────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                      DATA LAYER                              │
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │  MongoDB    │  │  PostgreSQL  │  │  Redis           │   │
│  │  (NoSQL)    │  │  (RDBMS)     │  │  (Cache)         │   │
│  │             │  │              │  │                  │   │
│  │  - SCADA    │  │  - Users     │  │  - Sessions      │   │
│  │  - Logs     │  │  - Assets    │  │  - Real-time     │   │
│  │  - Events   │  │  - Config    │  │  - Predictions   │   │
│  └─────────────┘  └──────────────┘  └──────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

---

## 📦 Component Breakdown

### Frontend (Next.js + React)

**Technology Stack:**
- Next.js 14 (App Router)
- React 18
- Three.js (3D Rendering)
- GSAP + Framer Motion (Animations)
- TailwindCSS + ShadCN UI (Styling)
- Zustand (State Management)
- Socket.IO Client (WebSocket)
- Recharts (Data Visualization)

**Key Features:**
- Server-Side Rendering (SSR)
- Code splitting & lazy loading
- Optimized 3D rendering
- Real-time data visualization
- Responsive design

**File Structure:**
```
frontend/
├── app/                    # Next.js 14 App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   ├── digital-twin/      # 3D visualization
│   ├── dashboard/         # Operations dashboard
│   └── simulation/        # Fault simulation
├── components/
│   ├── three/             # Three.js components
│   │   ├── FloatingLines.tsx
│   │   ├── SubstationScene.tsx
│   │   └── EnergyParticles.tsx
│   └── ui/                # Reusable UI components
├── lib/
│   ├── utils.ts           # Helper functions
│   └── api.ts             # API client
└── styles/
    └── globals.css        # Global styles
```

---

### Backend (Node.js + Express)

**Technology Stack:**
- Node.js 18+
- Express.js
- TypeScript
- Socket.IO (WebSocket)
- JWT (Authentication)
- Bcrypt (Password Hashing)

**Key Features:**
- RESTful API
- Real-time WebSocket communication
- SCADA data simulation
- Role-based access control (RBAC)
- Request validation
- Rate limiting
- Error handling

**File Structure:**
```
backend/
├── src/
│   ├── server.ts          # Main entry point
│   ├── routes/            # API routes
│   │   ├── authRoutes.ts
│   │   ├── assetRoutes.ts
│   │   ├── simulationRoutes.ts
│   │   └── analyticsRoutes.ts
│   ├── middleware/        # Custom middleware
│   │   ├── auth.ts
│   │   ├── errorHandler.ts
│   │   └── rateLimiter.ts
│   ├── services/          # Business logic
│   │   └── scadaSimulation.ts
│   └── websocket/         # WebSocket handlers
│       └── websocketServer.ts
└── config/                # Configuration files
```

---

### ML Service (Python + FastAPI)

**Technology Stack:**
- Python 3.10+
- FastAPI
- TensorFlow/Keras (LSTM)
- XGBoost (Failure Prediction)
- Scikit-learn (Random Forest)
- NumPy, Pandas (Data Processing)

**ML Models:**
1. **Anomaly Detection** - LSTM Neural Network
   - Detects unusual patterns in time-series SCADA data
   - Real-time anomaly scoring
   
2. **Failure Prediction** - XGBoost Classifier
   - Predicts probability of asset failure
   - Multi-feature analysis
   
3. **Health Index** - Random Forest Regression
   - Calculates comprehensive health score
   - Weighted metric aggregation

**File Structure:**
```
ml-service/
├── main.py                # FastAPI application
├── services/
│   ├── anomaly_detection.py
│   ├── failure_prediction.py
│   └── health_index.py
├── models/                # Trained ML models
└── requirements.txt       # Python dependencies
```

---

## 🔄 Data Flow

### Real-Time SCADA Data Flow

```
SCADA Simulation (Backend)
          ↓
   Generate Data
          ↓
    WebSocket Broadcast
          ↓
   ┌──────────────┬──────────────┐
   ↓              ↓              ↓
Frontend      ML Service    Database
(Display)    (Analysis)    (Storage)
```

### Fault Simulation Flow

```
User Interface (Frontend)
          ↓
  Select Scenario
          ↓
  POST /api/simulation/start (Backend)
          ↓
  Inject Fault Conditions
          ↓
  Broadcast Events via WebSocket
          ↓
  Update 3D Visualization
```

### ML Prediction Flow

```
Historical Data (Database)
          ↓
  POST /api/predict/failure (ML Service)
          ↓
  Feature Engineering
          ↓
  Model Inference (XGBoost)
          ↓
  Return Predictions + Recommendations
          ↓
  Display in Dashboard
```

---

## 🔐 Security Architecture

### Authentication & Authorization

```
User Request
    ↓
JWT Token Validation
    ↓
Role Check (RBAC)
    ↓
┌─────────────────────────┐
│ Roles:                  │
│ - Admin: Full access    │
│ - Operator: Control     │
│ - Engineer: Analysis    │
│ - Viewer: Read-only     │
└─────────────────────────┘
```

**Security Layers:**
1. **Authentication**: JWT-based
2. **Authorization**: Role-based access control
3. **Rate Limiting**: Per-IP request limits
4. **Input Validation**: Request sanitization
5. **CORS**: Origin whitelisting
6. **Helmet.js**: HTTP security headers
7. **Password Hashing**: Bcrypt with salt

---

## 📊 Database Schema

### MongoDB (Time-Series)
```javascript
// SCADA Data Collection
{
  assetId: "T1",
  timestamp: ISODate("2025-01-16T12:00:00Z"),
  voltage: 400.5,
  current: 1250.3,
  temperature: 68.5,
  activePower: 478.2,
  reactivePower: 95.6,
  frequency: 50.02
}

// Alerts Collection
{
  id: "alert_123",
  assetId: "T2",
  severity: "high",
  message: "Temperature exceeds threshold",
  timestamp: ISODate("2025-01-16T12:05:00Z"),
  acknowledged: false
}
```

### PostgreSQL (Relational)
```sql
-- Users Table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  role VARCHAR(20) NOT NULL,
  full_name VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Assets Table
CREATE TABLE assets (
  id VARCHAR(20) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  type VARCHAR(50) NOT NULL,
  voltage_rating DECIMAL(10,2),
  current_rating DECIMAL(10,2),
  manufacturer VARCHAR(100),
  install_date DATE,
  status VARCHAR(20) DEFAULT 'active'
);
```

---

## 🚀 Performance Optimization

### Frontend
- **Code Splitting**: Dynamic imports for routes
- **Image Optimization**: Next.js Image component
- **3D Optimization**: 
  - Geometry instancing
  - Frustum culling
  - LOD (Level of Detail)
  - Texture compression

### Backend
- **Connection Pooling**: Database connections
- **Caching**: Redis for frequently accessed data
- **Compression**: Gzip response compression
- **Query Optimization**: Indexed database queries

### WebSocket
- **Message Batching**: Reduce bandwidth
- **Compression**: Socket.IO compression
- **Selective Broadcasting**: Room-based subscriptions

---

## 📈 Scalability

### Horizontal Scaling
- **Load Balancer**: NGINX/HAProxy
- **Multiple Backend Instances**: PM2 cluster mode
- **Database Sharding**: MongoDB sharding for time-series
- **Microservices**: Independent ML service scaling

### Vertical Scaling
- **Resource Allocation**: Docker resource limits
- **Memory Optimization**: Efficient data structures
- **CPU Optimization**: Worker threads for intensive tasks

---

## 🔧 Monitoring & Logging

### Application Monitoring
- **Morgan**: HTTP request logging
- **Winston**: Application logging
- **Health Checks**: `/health` endpoints

### Performance Monitoring
- **Response Times**: API endpoint metrics
- **WebSocket Connections**: Active connection count
- **Database Performance**: Query execution times

### Error Tracking
- **Centralized Logging**: Log aggregation
- **Error Alerts**: Critical error notifications
- **Stack Traces**: Development mode debugging

---

## 🌐 Deployment Architecture

### Docker Containerization
```
┌─────────────────────────────────────┐
│         Docker Compose              │
│  ┌──────────┐  ┌──────────────┐    │
│  │ Frontend │  │  Backend     │    │
│  │ (Node)   │  │  (Node)      │    │
│  └──────────┘  └──────────────┘    │
│  ┌──────────┐  ┌──────────────┐    │
│  │ML Service│  │  Databases   │    │
│  │ (Python) │  │ (Mongo/PG)   │    │
│  └──────────┘  └──────────────┘    │
└─────────────────────────────────────┘
```

### Production Deployment
- **Reverse Proxy**: NGINX
- **SSL/TLS**: Let's Encrypt certificates
- **Process Manager**: PM2 for Node.js
- **Container Orchestration**: Docker Swarm/Kubernetes (optional)

---

## 🎯 System Requirements

### Development
- **CPU**: 4 cores
- **RAM**: 8 GB
- **Storage**: 20 GB SSD

### Production
- **CPU**: 8+ cores
- **RAM**: 16+ GB
- **Storage**: 100+ GB SSD
- **Network**: 100 Mbps+

---

**Architecture Version**: 1.0.0  
**Last Updated**: January 2025  
**Smart India Hackathon 2025 - Problem Statement SIH25191**
