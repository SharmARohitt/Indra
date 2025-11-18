#!/usr/bin/env pwsh
# INDRA Quick Launch Script

Write-Host "`n🚀 Starting INDRA Digital Twin System..." -ForegroundColor Cyan
Write-Host "=======================================" -ForegroundColor Cyan

# Check if services are already running
$frontendRunning = $false
$backendRunning = $false
$mlRunning = $false

try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000" -UseBasicParsing -TimeoutSec 2
    $frontendRunning = $true
    Write-Host "✅ Frontend already running" -ForegroundColor Green
} catch {
    Write-Host "⚠️ Frontend not running" -ForegroundColor Yellow
}

try {
    $response = Invoke-WebRequest -Uri "http://localhost:5001/health" -UseBasicParsing -TimeoutSec 2
    $backendRunning = $true
    Write-Host "✅ Backend already running" -ForegroundColor Green
} catch {
    Write-Host "⚠️ Backend not running" -ForegroundColor Yellow
}

try {
    $response = Invoke-WebRequest -Uri "http://localhost:8000/health" -UseBasicParsing -TimeoutSec 2
    $mlRunning = $true
    Write-Host "✅ ML Service already running" -ForegroundColor Green
} catch {
    Write-Host "⚠️ ML Service not running" -ForegroundColor Yellow
}

if ($frontendRunning -and $backendRunning -and $mlRunning) {
    Write-Host "`n🎉 All services are already running!" -ForegroundColor Green
    Write-Host "`n🌐 Access your application at:" -ForegroundColor Cyan
    Write-Host "   http://localhost:3000" -ForegroundColor White
    exit 0
}

Write-Host "`n📦 Starting missing services..." -ForegroundColor Yellow

# Start ML Service if not running
if (-not $mlRunning) {
    Write-Host "`n🐍 Starting ML Service..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\ml-service'; .\venv\Scripts\Activate.ps1; uvicorn main:app --reload --port 8000" -WindowStyle Minimized
    Start-Sleep 3
}

# Start Backend if not running
if (-not $backendRunning) {
    Write-Host "`n⚙️ Starting Backend..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\backend'; npm run dev" -WindowStyle Minimized
    Start-Sleep 3
}

# Start Frontend if not running
if (-not $frontendRunning) {
    Write-Host "`n🎨 Starting Frontend..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PWD\frontend'; npm run dev" -WindowStyle Minimized
    Start-Sleep 5
}

Write-Host "`n⏳ Waiting for services to initialize..." -ForegroundColor Yellow
Start-Sleep 10

Write-Host "`n🔍 Checking service status..." -ForegroundColor Yellow

$attempts = 0
$maxAttempts = 30

while ($attempts -lt $maxAttempts) {
    $allRunning = $true
    
    try {
        Invoke-WebRequest -Uri "http://localhost:3000" -UseBasicParsing -TimeoutSec 2 | Out-Null
    } catch {
        $allRunning = $false
    }
    
    try {
        Invoke-WebRequest -Uri "http://localhost:5001/health" -UseBasicParsing -TimeoutSec 2 | Out-Null
    } catch {
        $allRunning = $false
    }
    
    try {
        Invoke-WebRequest -Uri "http://localhost:8000/health" -UseBasicParsing -TimeoutSec 2 | Out-Null
    } catch {
        $allRunning = $false
    }
    
    if ($allRunning) {
        break
    }
    
    Write-Host "." -NoNewline
    Start-Sleep 2
    $attempts++
}

Write-Host ""

if ($attempts -ge $maxAttempts) {
    Write-Host "`n❌ Some services failed to start properly" -ForegroundColor Red
    Write-Host "Please check the individual terminal windows for errors" -ForegroundColor Yellow
} else {
    Write-Host "`n🎉 All services are now running!" -ForegroundColor Green
}

Write-Host "`n=====================================" -ForegroundColor Cyan
Write-Host "   INDRA System Ready!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "`n🌐 Access Points:" -ForegroundColor Cyan
Write-Host "   Frontend:    http://localhost:3000" -ForegroundColor White
Write-Host "   Backend API: http://localhost:5001" -ForegroundColor White
Write-Host "   ML Service:  http://localhost:8000" -ForegroundColor White
Write-Host "`n🔑 Demo Credentials:" -ForegroundColor Cyan
Write-Host "   Username: admin" -ForegroundColor White
Write-Host "   Password: password" -ForegroundColor White
Write-Host "`n📱 Pages to Explore:" -ForegroundColor Cyan
Write-Host "   • Landing Page     - Animated hero with FloatingLines" -ForegroundColor White
Write-Host "   • Digital Twin     - Interactive 3D substation" -ForegroundColor White
Write-Host "   • Dashboard        - Real-time operations center" -ForegroundColor White
Write-Host "   • Simulation       - Fault testing scenarios" -ForegroundColor White
Write-Host "`n🛠️ Features:" -ForegroundColor Cyan
Write-Host "   ✨ Interactive shader-based background animation" -ForegroundColor White
Write-Host "   ⚡ Real-time SCADA data simulation" -ForegroundColor White
Write-Host "   🤖 AI/ML predictive analytics" -ForegroundColor White
Write-Host "   🔌 WebSocket live updates" -ForegroundColor White
Write-Host "   🎨 Responsive modern UI" -ForegroundColor White
Write-Host "`n💡 Tip: Move your mouse around to see interactive effects!" -ForegroundColor Yellow

# Optionally open browser
$openBrowser = Read-Host "`nOpen browser automatically? (y/n)"
if ($openBrowser -eq "y" -or $openBrowser -eq "Y") {
    Start-Process "http://localhost:3000"
}

Write-Host "`n🚀 Ready for demonstration!" -ForegroundColor Green