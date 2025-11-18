# INDRA - Intelligent Digital Replica for Real-time Automation

## 🏗️ Enterprise-Grade Digital Twin for 400/220 kV EHV Substations

**INDRA** is a production-level AI/ML-enabled Digital Twin platform designed for high-voltage electrical substations. It combines real-time 3D visualization, predictive analytics, and fault simulation in a secure, modular architecture.

---

## 🎯 Features

### Core Capabilities
- **Real-Time 3D Digital Twin**: Photorealistic 400/220 kV substation model with live data overlay
- **Predictive Maintenance**: ML-driven failure prediction and health index computation
- **Fault Simulation**: Interactive scenario testing with visual feedback
- **SCADA Integration**: Real-time telemetry ingestion via WebSockets
- **Asset Management**: Comprehensive tracking of transformers, breakers, isolators, and more
- **Role-Based Access Control**: Secure multi-user access (Admin/Operator/Engineer/Viewer)

### Technical Highlights
- **Frontend**: Next.js 14 (App Router), Three.js, GSAP, TailwindCSS, ShadCN UI
- **Backend**: Node.js (Express), Python (FastAPI), WebSockets, Message Queue
- **3D Engine**: WebGL-optimized GLTF/GLB rendering with real-time state sync
- **AI/ML**: Anomaly detection (LSTM), failure prediction (XGBoost), health analytics
- **Database**: MongoDB for time-series data, PostgreSQL for relational data
- **Infrastructure**: Docker containerization, microservices architecture

---

## 📁 Project Structure

```
INDRA/
├── frontend/                 # Next.js React application
│   ├── app/                 # App router pages
│   ├── components/          # Reusable UI components
│   ├── lib/                 # Utilities, state management, API clients
│   ├── public/              # Static assets, 3D models (GLTF/GLB)
│   └── styles/              # Global styles
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── models/          # Data models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── websocket/       # Real-time data engine
│   │   └── middleware/      # Auth, validation, logging
│   └── config/              # Configuration files
├── ml-service/              # Python ML/AI microservice
│   ├── models/              # Trained ML models
│   ├── services/            # Prediction, anomaly detection
│   └── api/                 # FastAPI endpoints
├── docker/                  # Docker configurations
└── docs/                    # Documentation
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/yarn
- Python 3.10+
- Docker & Docker Compose
- MongoDB 6.0+
- PostgreSQL 14+

### Installation

#### 1. Clone Repository
```bash
git clone <repository-url>
cd Indra
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Access at: `http://localhost:3000`

#### 3. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Configure environment variables
npm run dev
```
API runs at: `http://localhost:5000`

#### 4. ML Service Setup
```bash
cd ml-service
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
ML API at: `http://localhost:8000`

#### 5. Docker Deployment (Recommended)
```bash
docker-compose up --build
```

---

## 🎨 Application Pages

### 1. **Landing Page** (`/`)
- Animated FloatingLines Three.js background
- Hero section with system overview
- Feature cards with smooth scroll animations
- Call-to-action buttons

### 2. **3D Digital Twin** (`/digital-twin`)
- High-fidelity 3D substation model
- Interactive asset selection and tooltips
- Real-time data overlays (voltage, current, temperature, SF6 pressure)
- Visual alerts: glow/pulse effects for warnings
- Orbit controls, zoom, pan, wireframe toggle

### 3. **Operations Dashboard** (`/dashboard`)
- Real-time SCADA data streams
- Asset health indices
- Protection relay event logs
- AI-predicted failure scores
- Color-coded alerts (Green/Yellow/Red)
- Interactive charts (Recharts)

### 4. **Fault Simulation** (`/simulation`)
- Scenario selection (short circuit, overload, breaker failure)
- Visual fault propagation in 3D model
- Animated electrical behavior (sparks, power flow)
- Load flow analysis
- Event logging

---

## 🔌 API Endpoints

### REST API
```
GET    /api/assets              # List all substation assets
GET    /api/assets/:id          # Get asset details
POST   /api/simulation          # Start fault simulation
GET    /api/health              # System health check
GET    /api/analytics           # ML-driven insights
POST   /api/auth/login          # User authentication
```

### WebSocket Endpoints
```
ws://localhost:5000/live        # Real-time SCADA data stream
ws://localhost:5000/alerts      # Real-time alert notifications
```

---

## 🧠 ML/AI Capabilities

### Models Implemented
1. **Anomaly Detection**: LSTM-based time-series analysis
2. **Failure Prediction**: XGBoost classifier for asset health
3. **Health Index**: Random Forest regression
4. **Load Flow Estimation**: Physics-informed neural network

### Training Data
- Historical SCADA data
- Maintenance logs
- Environmental sensor readings
- Protection relay events

---

## 🏗️ 3D Model Specifications

### Substation Assets (Modular GLTF/GLB)
- **Transformers**: 9m × 5m × 7m (400/220 kV)
- **Reactors**: Shunt reactors with bushings
- **Circuit Breakers**: SF6 type with operating mechanisms
- **Isolators**: Double-break type
- **Busbars**: Double busbar configuration
- **CT/CVT**: Current and voltage transformers
- **Lightning Arresters**: Metal oxide type
- **Gantries**: 12-15m height steel structures
- **Control Room**: Single-line diagram display

### Rendering Features
- HDRI environment lighting
- Ambient occlusion
- Real-time shadows
- Wireframe overlay toggle
- LOD (Level of Detail) optimization

---

## 🔐 Security

- **JWT-based Authentication**
- **Role-Based Access Control (RBAC)**
  - Admin: Full system access
  - Operator: Operational controls
  - Engineer: Analysis and simulation
  - Viewer: Read-only access
- **API Rate Limiting**
- **Input Validation & Sanitization**
- **Encrypted WebSocket Connections**

---

## 📊 Performance Optimization

- **Frontend**: Code splitting, lazy loading, image optimization
- **3D Rendering**: Geometry instancing, frustum culling, texture compression
- **Backend**: Connection pooling, caching (Redis), query optimization
- **WebSocket**: Message batching, compression

---

## 🧪 Testing

```bash
# Frontend tests
cd frontend
npm run test

# Backend tests
cd backend
npm run test

# ML service tests
cd ml-service
pytest
```

---

## 📦 Deployment

### Production Build
```bash
# Frontend
cd frontend
npm run build
npm run start

# Backend
cd backend
npm run build
npm run start:prod

# Docker (All services)
docker-compose -f docker-compose.prod.yml up -d
```

---

## 🤝 Contributing

This is a competition project for Smart India Hackathon 2025 (Problem Statement SIH25191).

---

## 📄 License

Proprietary - All rights reserved

---

## 👥 Team

**HackQuest** - Building the future of smart grid infrastructure

---

## 📞 Support

For issues and questions, please refer to the documentation in `/docs` folder.

---

**Built with ❤️ for Smart India Hackathon 2025**
