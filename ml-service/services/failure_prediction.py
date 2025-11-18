import numpy as np
from typing import List, Dict, Any
from datetime import datetime, timedelta

class FailurePredictor:
    """
    XGBoost-based failure prediction model
    """
    
    def __init__(self):
        self.model = None
        self._load_model()
    
    def _load_model(self):
        """
        Load pre-trained XGBoost model
        """
        # Mock model loading
        self.model = "XGBOOST_FAILURE_PREDICTION_V1"
        print("✓ Failure prediction model loaded")
    
    def is_loaded(self) -> bool:
        return self.model is not None
    
    def predict(self, asset_id: str, historical_data: List[Dict[str, Any]], timeframe: int = 30) -> Dict[str, Any]:
        """
        Predict probability of failure within timeframe
        
        Args:
            asset_id: Asset identifier
            historical_data: Historical sensor data
            timeframe: Prediction timeframe in days
        
        Returns:
            Prediction result with probability and recommendations
        """
        # Mock prediction logic
        # In production, use actual trained model
        
        # Calculate trend indicators
        if len(historical_data) < 10:
            return {
                "probability": 0.05,
                "confidence": 0.3,
                "timeframe": f"{timeframe} days",
                "risk_level": "low",
                "factors": [],
                "recommendations": ["Insufficient data for accurate prediction"]
            }
        
        # Extract features
        temperatures = [d.get('temperature', 65) for d in historical_data[-20:]]
        vibrations = [d.get('vibration', 0.5) for d in historical_data[-20:]]
        
        # Calculate metrics
        avg_temp = np.mean(temperatures)
        temp_trend = np.polyfit(range(len(temperatures)), temperatures, 1)[0]
        max_temp = max(temperatures)
        
        avg_vibration = np.mean(vibrations) if vibrations else 0.5
        
        # Simple rule-based prediction (replace with ML model)
        probability = 0.05
        risk_factors = []
        
        if avg_temp > 75:
            probability += 0.15
            risk_factors.append("Elevated average temperature")
        
        if temp_trend > 0.5:
            probability += 0.2
            risk_factors.append("Rising temperature trend")
        
        if max_temp > 85:
            probability += 0.25
            risk_factors.append("Temperature spikes detected")
        
        if avg_vibration > 0.8:
            probability += 0.15
            risk_factors.append("High vibration levels")
        
        # Clamp probability
        probability = min(probability, 0.95)
        
        # Determine risk level
        if probability < 0.3:
            risk_level = "low"
        elif probability < 0.6:
            risk_level = "medium"
        else:
            risk_level = "high"
        
        # Generate recommendations
        recommendations = self._generate_recommendations(risk_level, risk_factors)
        
        return {
            "probability": round(probability, 3),
            "confidence": 0.85,
            "timeframe": f"{timeframe} days",
            "risk_level": risk_level,
            "factors": risk_factors,
            "recommendations": recommendations,
            "predictedFailureDate": (datetime.utcnow() + timedelta(days=int(timeframe * (1 - probability)))).isoformat()
        }
    
    def _generate_recommendations(self, risk_level: str, factors: List[str]) -> List[str]:
        """Generate maintenance recommendations based on risk"""
        recommendations = []
        
        if risk_level == "high":
            recommendations.extend([
                "Schedule immediate inspection",
                "Consider preventive maintenance",
                "Monitor asset continuously"
            ])
        elif risk_level == "medium":
            recommendations.extend([
                "Schedule inspection within 7 days",
                "Review operational parameters",
                "Increase monitoring frequency"
            ])
        else:
            recommendations.extend([
                "Continue normal monitoring",
                "Schedule routine maintenance"
            ])
        
        return recommendations
