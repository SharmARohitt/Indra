# INDRA - Installation & Setup Guide

## 📋 Prerequisites

Before installing INDRA, ensure you have the following installed:

- **Node.js** 18.x or higher
- **npm** 9.x or higher
- **Python** 3.10 or higher
- **Docker** & **Docker Compose** (for containerized deployment)
- **MongoDB** 6.0+ (if running without Docker)
- **PostgreSQL** 14+ (if running without Docker)
- **Redis** 7+ (if running without Docker)

---

## 🚀 Quick Start (Docker - Recommended)

The fastest way to run INDRA is using Docker Compose:

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Indra
```

### 2. Configure Environment Variables
```bash
cp .env.docker .env
```

Edit `.env` and set secure passwords:
```env
POSTGRES_PASSWORD=your_secure_password
JWT_SECRET=your_super_secret_key_at_least_32_chars
```

### 3. Build and Start All Services
```bash
docker-compose up --build
```

### 4. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **ML Service**: http://localhost:8000

**Default Login Credentials:**
- Username: `admin`
- Password: `password`

---

## 💻 Local Development Setup

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The frontend will be available at `http://localhost:3000`

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and configure database connections, then:

```bash
npm run dev
```

The backend API will be available at `http://localhost:5000`

### ML Service Setup

```bash
cd ml-service
python -m venv venv

# On Windows
venv\Scripts\activate

# On Linux/Mac
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload --port 8000
```

The ML service will be available at `http://localhost:8000`

---

## 🗄️ Database Setup

### MongoDB (Time-Series Data)

```bash
# Install MongoDB
# Windows: Download from https://www.mongodb.com/try/download/community
# Linux: sudo apt install mongodb

# Start MongoDB
mongod --dbpath /path/to/data
```

### PostgreSQL (Relational Data)

```bash
# Install PostgreSQL
# Windows: Download from https://www.postgresql.org/download/
# Linux: sudo apt install postgresql

# Create database
psql -U postgres
CREATE DATABASE indra;
CREATE USER indra_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE indra TO indra_user;
```

### Redis (Caching)

```bash
# Install Redis
# Windows: Use Redis for Windows or WSL
# Linux: sudo apt install redis-server

# Start Redis
redis-server
```

---

## ⚙️ Configuration

### Frontend Configuration (`frontend/.env`)

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_WS_URL=ws://localhost:5000
NEXT_PUBLIC_ML_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=INDRA
```

### Backend Configuration (`backend/.env`)

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/indra
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=indra
POSTGRES_USER=indra_user
POSTGRES_PASSWORD=your_password
REDIS_HOST=localhost
REDIS_PORT=6379
JWT_SECRET=your_super_secret_key
ML_SERVICE_URL=http://localhost:8000
CORS_ORIGIN=http://localhost:3000
```

### ML Service Configuration (`ml-service/.env`)

```env
ML_SERVICE_PORT=8000
BACKEND_API_URL=http://localhost:5000
MONGODB_URI=mongodb://localhost:27017/indra_ml
REDIS_HOST=localhost
REDIS_PORT=6379
```

---

## 🧪 Testing

### Frontend Tests
```bash
cd frontend
npm run test
```

### Backend Tests
```bash
cd backend
npm run test
```

### ML Service Tests
```bash
cd ml-service
pytest
```

---

## 📦 Production Deployment

### Build for Production

#### Frontend
```bash
cd frontend
npm run build
npm run start
```

#### Backend
```bash
cd backend
npm run build
npm run start:prod
```

### Docker Production Deployment

```bash
docker-compose -f docker-compose.prod.yml up -d
```

---

## 🔒 Security Considerations

1. **Change Default Passwords**: Update all default credentials before deployment
2. **JWT Secret**: Use a strong, random JWT secret (minimum 32 characters)
3. **Database Passwords**: Use complex passwords for all database connections
4. **CORS**: Configure CORS_ORIGIN to match your production domain
5. **HTTPS**: Use HTTPS in production with valid SSL certificates
6. **Rate Limiting**: Configure rate limiting based on your needs
7. **Firewall**: Restrict database ports to localhost or internal network

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find and kill process using port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod --version`
- Check connection string in `.env`
- Verify MongoDB is listening on port 27017

### WebSocket Connection Failed
- Verify backend is running on port 5000
- Check firewall settings
- Ensure WebSocket URL is correct in frontend `.env`

### ML Service Import Error
- Activate virtual environment
- Reinstall dependencies: `pip install -r requirements.txt`
- Check Python version: `python --version` (should be 3.10+)

---

## 📞 Support

For issues and questions:
- Check the `/docs` folder for detailed documentation
- Review error logs in `backend/logs/`
- Verify all environment variables are correctly set

---

## 🎯 Next Steps

After successful installation:

1. Explore the **Landing Page** at http://localhost:3000
2. Navigate to **3D Digital Twin** to see the substation visualization
3. Check the **Operations Dashboard** for real-time metrics
4. Try **Fault Simulation** scenarios
5. Review API documentation at http://localhost:5000/health

---

**Built for Smart India Hackathon 2025 - SIH25191**
