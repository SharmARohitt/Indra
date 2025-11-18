from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import uvicorn
from datetime import datetime
import os
from dotenv import load_dotenv

# Import ML services
from services.anomaly_detection import AnomalyDetector
from services.failure_prediction import FailurePredictor
from services.health_index import HealthIndexCalculator

load_dotenv()

app = FastAPI(
    title="INDRA ML Service",
    description="AI/ML Microservice for Digital Twin Analytics",
    version="1.0.0"
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("CORS_ORIGIN", "http://localhost:3000")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize ML services
anomaly_detector = AnomalyDetector()
failure_predictor = FailurePredictor()
health_calculator = HealthIndexCalculator()

# Pydantic Models
class AssetData(BaseModel):
    assetId: str
    voltage: float
    current: float
    temperature: float
    vibration: Optional[float] = None
    oilQuality: Optional[float] = None
    sf6Pressure: Optional[float] = None
    loadFactor: Optional[float] = None

class PredictionRequest(BaseModel):
    assetId: str
    historicalData: List[Dict[str, Any]]
    timeframe: int = 30  # days

class AnomalyRequest(BaseModel):
    assetId: str
    dataPoints: List[Dict[str, Any]]

class HealthIndexRequest(BaseModel):
    assetId: str
    metrics: Dict[str, float]

# Routes
@app.get("/")
async def root():
    return {
        "service": "INDRA ML Service",
        "status": "operational",
        "version": "1.0.0",
        "timestamp": datetime.utcnow().isoformat()
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "models_loaded": {
            "anomaly_detector": anomaly_detector.is_loaded(),
            "failure_predictor": failure_predictor.is_loaded(),
            "health_calculator": health_calculator.is_loaded()
        },
        "timestamp": datetime.utcnow().isoformat()
    }

@app.post("/api/predict/failure")
async def predict_failure(request: PredictionRequest):
    """
    Predict probability of asset failure within specified timeframe
    """
    try:
        prediction = failure_predictor.predict(
            asset_id=request.assetId,
            historical_data=request.historicalData,
            timeframe=request.timeframe
        )
        
        return {
            "success": True,
            "assetId": request.assetId,
            "prediction": prediction
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/detect/anomalies")
async def detect_anomalies(request: AnomalyRequest):
    """
    Detect anomalies in time-series asset data
    """
    try:
        anomalies = anomaly_detector.detect(
            asset_id=request.assetId,
            data_points=request.dataPoints
        )
        
        return {
            "success": True,
            "assetId": request.assetId,
            "anomalies": anomalies
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/calculate/health-index")
async def calculate_health_index(request: HealthIndexRequest):
    """
    Calculate asset health index based on multiple metrics
    """
    try:
        health_index = health_calculator.calculate(
            asset_id=request.assetId,
            metrics=request.metrics
        )
        
        return {
            "success": True,
            "assetId": request.assetId,
            "healthIndex": health_index
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/recommendations/{asset_id}")
async def get_recommendations(asset_id: str):
    """
    Get AI-driven maintenance recommendations for an asset
    """
    # Mock recommendations
    recommendations = [
        {
            "priority": "high",
            "action": "Schedule thermal imaging inspection",
            "reason": "Temperature trending upward",
            "timeline": "Within 7 days"
        },
        {
            "priority": "medium",
            "action": "Perform oil quality analysis",
            "reason": "Approaching maintenance interval",
            "timeline": "Within 30 days"
        },
        {
            "priority": "low",
            "action": "Review load patterns",
            "reason": "Optimize operational efficiency",
            "timeline": "Next quarterly review"
        }
    ]
    
    return {
        "success": True,
        "assetId": asset_id,
        "recommendations": recommendations,
        "generatedAt": datetime.utcnow().isoformat()
    }

if __name__ == "__main__":
    port = int(os.getenv("ML_SERVICE_PORT", "8000"))
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=port,
        reload=True,
        log_level="info"
    )
