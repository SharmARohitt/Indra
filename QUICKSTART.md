# 🚀 INDRA Quick Start Guide

## Get Started in 5 Minutes!

### Prerequisites Check
```powershell
# Check if you have Node.js installed
node --version  # Should be 18.x or higher

# Check if you have Docker installed
docker --version
docker-compose --version
```

---

## Option 1: Docker Quick Start (Recommended) ⚡

### Step 1: Clone & Configure
```powershell
# Clone repository
git clone <repository-url>
cd Indra

# Create environment file
Copy-Item .env.docker .env

# Edit .env and set passwords (use notepad or VS Code)
notepad .env
```

### Step 2: Launch Everything
```powershell
docker-compose up --build
```

**Wait 2-3 minutes** for all services to start. You'll see:
```
✅ MongoDB started
✅ PostgreSQL started
✅ Redis started
✅ Backend API started on port 5000
✅ ML Service started on port 8000
✅ Frontend started on port 3000
```

### Step 3: Access the Application
Open your browser:
- **Main Application**: http://localhost:3000
- **Login**: username: `admin`, password: `password`

**That's it! 🎉 You're running INDRA!**

---

## Option 2: Local Development Setup 💻

### Frontend Only (Quick Preview)
```powershell
cd frontend
npm install
npm run dev
```
Visit: http://localhost:3000

*Note: Without backend, some features won't work.*

### Full Stack (All Services)

#### Terminal 1: Frontend
```powershell
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

#### Terminal 2: Backend
```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run dev
```

#### Terminal 3: ML Service
```powershell
cd ml-service
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn main:app --reload --port 8000
```

---

## 🎯 What to Explore First

### 1. Landing Page (http://localhost:3000)
- See the animated FloatingLines background
- Explore feature cards
- Check system stats

### 2. 3D Digital Twin (http://localhost:3000/digital-twin)
- Interactive 3D substation model
- Click on assets to see real-time data
- Toggle wireframe mode
- Watch live SCADA updates

### 3. Operations Dashboard (http://localhost:3000/dashboard)
- Real-time metrics
- Load profile charts
- Asset health indicators
- Live alerts

### 4. Fault Simulation (http://localhost:3000/simulation)
- Select a scenario (e.g., "Short Circuit Fault")
- Click "Run Simulation"
- Watch the simulation log
- Observe system behavior

---

## 🔑 Default Credentials

**Admin Account:**
- Username: `admin`
- Password: `password`

**Operator Account:**
- Username: `operator`
- Password: `password`

⚠️ **Change these in production!**

---

## 🧪 Test the APIs

### Backend API Health Check
```powershell
# Using PowerShell
Invoke-WebRequest -Uri http://localhost:5000/health | Select-Object -Expand Content
```

Expected response:
```json
{
  "status": "OK",
  "service": "INDRA Backend API",
  "uptime": 42.5
}
```

### ML Service Health Check
```powershell
Invoke-WebRequest -Uri http://localhost:8000/health | Select-Object -Expand Content
```

### Get Assets (requires login)
```powershell
# First, login to get token
$loginBody = @{
    username = "admin"
    password = "password"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri http://localhost:5000/api/v1/auth/login `
    -Method Post `
    -Body $loginBody `
    -ContentType "application/json"

$token = $response.data.token

# Then get assets
$headers = @{
    Authorization = "Bearer $token"
}

Invoke-RestMethod -Uri http://localhost:5000/api/v1/assets `
    -Headers $headers
```

---

## 🐛 Common Issues & Fixes

### Port Already in Use
```powershell
# Find process using port 3000
Get-NetTCPConnection -LocalPort 3000 | Select-Object -Property OwningProcess
# Kill process
Stop-Process -Id <PID> -Force
```

### Docker Issues
```powershell
# Stop all containers
docker-compose down

# Remove volumes and start fresh
docker-compose down -v
docker-compose up --build
```

### npm Install Fails
```powershell
# Clear npm cache
npm cache clean --force
# Try again
npm install
```

### Python Package Issues
```powershell
# Make sure virtual environment is activated
.\venv\Scripts\activate

# Upgrade pip
python -m pip install --upgrade pip

# Reinstall packages
pip install -r requirements.txt
```

---

## 📝 Next Steps

1. **Explore the Code**
   - Check `frontend/app/` for pages
   - Review `backend/src/routes/` for API endpoints
   - See `ml-service/services/` for ML models

2. **Read Documentation**
   - `docs/INSTALLATION.md` - Detailed setup
   - `docs/API.md` - API reference
   - `docs/ARCHITECTURE.md` - System design

3. **Customize**
   - Add new assets to the digital twin
   - Create custom simulation scenarios
   - Integrate with real SCADA systems

4. **Deploy**
   - Follow production deployment guide
   - Set up monitoring
   - Configure backups

---

## 🎓 Learning Resources

### Three.js (3D Graphics)
- Official Docs: https://threejs.org/docs/
- R3F (React Three Fiber): https://docs.pmnd.rs/react-three-fiber

### Next.js (Frontend Framework)
- Official Docs: https://nextjs.org/docs

### FastAPI (ML Service)
- Official Docs: https://fastapi.tiangolo.com/

### Socket.IO (WebSocket)
- Official Docs: https://socket.io/docs/

---

## 💡 Tips & Tricks

### Hot Reload
All services support hot reload:
- **Frontend**: Edit files in `frontend/` → automatic refresh
- **Backend**: Edit `.ts` files → nodemon restarts
- **ML Service**: Edit `.py` files → uvicorn reloads

### Debug Mode
```powershell
# Frontend - Enable verbose logging
$env:DEBUG = "*"
npm run dev

# Backend - Set log level
$env:LOG_LEVEL = "debug"
npm run dev
```

### Performance
- Keep Docker Desktop updated
- Allocate enough RAM to Docker (Settings → Resources)
- Close unnecessary applications while developing

---

## 📞 Need Help?

### Check Logs
```powershell
# Docker logs
docker-compose logs -f

# Specific service
docker-compose logs -f frontend
docker-compose logs -f backend
```

### Verify Services
```powershell
# Check what's running
docker-compose ps

# Check if ports are listening
netstat -an | findstr "3000"
netstat -an | findstr "5000"
netstat -an | findstr "8000"
```

---

## ✅ Quick Commands Reference

```powershell
# Start everything
docker-compose up

# Start in background
docker-compose up -d

# Stop everything
docker-compose down

# View logs
docker-compose logs -f

# Rebuild after code changes
docker-compose up --build

# Reset everything
docker-compose down -v
docker-compose up --build
```

---

**Happy Coding! 🚀**

Built for **Smart India Hackathon 2025** - Problem Statement **SIH25191**

**Team: HackQuest**
