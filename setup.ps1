#!/usr/bin/env pwsh
# INDRA Setup Script for Windows PowerShell

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "   INDRA Setup & Installation" -ForegroundColor Cyan
Write-Host "   Smart India Hackathon 2025" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Check prerequisites
Write-Host "Checking prerequisites..." -ForegroundColor Yellow
Write-Host ""

# Check Node.js
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js not found. Please install Node.js 18+ from https://nodejs.org" -ForegroundColor Red
    exit 1
}

# Check npm
try {
    $npmVersion = npm --version
    Write-Host "✓ npm: v$npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ npm not found" -ForegroundColor Red
    exit 1
}

# Check Python
try {
    $pythonVersion = python --version
    Write-Host "✓ Python: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "⚠ Python not found. ML service will not work without Python 3.10+" -ForegroundColor Yellow
}

# Check Docker
try {
    $dockerVersion = docker --version
    Write-Host "✓ Docker: $dockerVersion" -ForegroundColor Green
    $hasDocker = $true
} catch {
    Write-Host "⚠ Docker not found. Will setup for local development only" -ForegroundColor Yellow
    $hasDocker = $false
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Choose Installation Method:" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "1. Docker (Recommended - All services)" -ForegroundColor White
Write-Host "2. Local Development (Manual setup)" -ForegroundColor White
Write-Host "3. Frontend Only (Quick preview)" -ForegroundColor White
Write-Host ""

$choice = Read-Host "Enter your choice (1-3)"

switch ($choice) {
    "1" {
        if (-not $hasDocker) {
            Write-Host "Docker is not installed. Please install Docker Desktop first." -ForegroundColor Red
            exit 1
        }

        Write-Host ""
        Write-Host "Setting up with Docker..." -ForegroundColor Green
        Write-Host ""

        # Create .env file
        if (-not (Test-Path ".env")) {
            Write-Host "Creating .env file..." -ForegroundColor Yellow
            Copy-Item ".env.docker" ".env"
            
            Write-Host ""
            Write-Host "⚠ IMPORTANT: Edit .env file and set secure passwords!" -ForegroundColor Yellow
            Write-Host "Press any key to continue after editing .env..." -ForegroundColor Yellow
            $null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
        }

        Write-Host ""
        Write-Host "Building and starting all services..." -ForegroundColor Green
        Write-Host "This may take 5-10 minutes on first run..." -ForegroundColor Yellow
        Write-Host ""

        docker-compose up --build

        Write-Host ""
        Write-Host "=====================================" -ForegroundColor Green
        Write-Host "✓ INDRA is now running!" -ForegroundColor Green
        Write-Host "=====================================" -ForegroundColor Green
        Write-Host ""
        Write-Host "Access the application at:" -ForegroundColor Cyan
        Write-Host "  Frontend:    http://localhost:3000" -ForegroundColor White
        Write-Host "  Backend API: http://localhost:5000" -ForegroundColor White
        Write-Host "  ML Service:  http://localhost:8000" -ForegroundColor White
        Write-Host ""
        Write-Host "Default login:" -ForegroundColor Cyan
        Write-Host "  Username: admin" -ForegroundColor White
        Write-Host "  Password: password" -ForegroundColor White
    }

    "2" {
        Write-Host ""
        Write-Host "Setting up for Local Development..." -ForegroundColor Green
        Write-Host ""

        # Frontend setup
        Write-Host "1. Setting up Frontend..." -ForegroundColor Yellow
        Set-Location frontend
        
        if (-not (Test-Path ".env")) {
            Copy-Item ".env.example" ".env"
        }
        
        Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
        npm install
        
        Set-Location ..
        Write-Host "✓ Frontend setup complete" -ForegroundColor Green
        Write-Host ""

        # Backend setup
        Write-Host "2. Setting up Backend..." -ForegroundColor Yellow
        Set-Location backend
        
        if (-not (Test-Path ".env")) {
            Copy-Item ".env.example" ".env"
        }
        
        Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
        npm install
        
        Set-Location ..
        Write-Host "✓ Backend setup complete" -ForegroundColor Green
        Write-Host ""

        # ML Service setup
        Write-Host "3. Setting up ML Service..." -ForegroundColor Yellow
        Set-Location ml-service
        
        if (-not (Test-Path ".env")) {
            Copy-Item ".env.example" ".env"
        }
        
        Write-Host "Creating Python virtual environment..." -ForegroundColor Yellow
        python -m venv venv
        
        Write-Host "Installing Python dependencies..." -ForegroundColor Yellow
        .\venv\Scripts\Activate.ps1
        pip install -r requirements.txt
        
        Set-Location ..
        Write-Host "✓ ML Service setup complete" -ForegroundColor Green
        Write-Host ""

        Write-Host "=====================================" -ForegroundColor Green
        Write-Host "✓ Local setup complete!" -ForegroundColor Green
        Write-Host "=====================================" -ForegroundColor Green
        Write-Host ""
        Write-Host "To start services:" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Terminal 1 - Frontend:" -ForegroundColor Yellow
        Write-Host "  cd frontend" -ForegroundColor White
        Write-Host "  npm run dev" -ForegroundColor White
        Write-Host ""
        Write-Host "Terminal 2 - Backend:" -ForegroundColor Yellow
        Write-Host "  cd backend" -ForegroundColor White
        Write-Host "  npm run dev" -ForegroundColor White
        Write-Host ""
        Write-Host "Terminal 3 - ML Service:" -ForegroundColor Yellow
        Write-Host "  cd ml-service" -ForegroundColor White
        Write-Host "  .\venv\Scripts\Activate.ps1" -ForegroundColor White
        Write-Host "  uvicorn main:app --reload --port 8000" -ForegroundColor White
    }

    "3" {
        Write-Host ""
        Write-Host "Setting up Frontend Only..." -ForegroundColor Green
        Write-Host ""

        Set-Location frontend
        
        if (-not (Test-Path ".env")) {
            Copy-Item ".env.example" ".env"
        }
        
        Write-Host "Installing dependencies..." -ForegroundColor Yellow
        npm install
        
        Write-Host ""
        Write-Host "Starting development server..." -ForegroundColor Green
        npm run dev
    }

    default {
        Write-Host "Invalid choice. Exiting." -ForegroundColor Red
        exit 1
    }
}
