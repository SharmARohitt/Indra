import numpy as np
from typing import List, Dict, Any
from datetime import datetime

class AnomalyDetector:
    """
    LSTM-based anomaly detection for time-series SCADA data
    """
    
    def __init__(self):
        self.model = None
        self.threshold = 0.7
        self._load_model()
    
    def _load_model(self):
        """
        Load pre-trained LSTM model
        In production, load actual trained model from file
        """
        # Mock model loading
        self.model = "LSTM_ANOMALY_MODEL_V1"
        print("✓ Anomaly detection model loaded")
    
    def is_loaded(self) -> bool:
        return self.model is not None
    
    def detect(self, asset_id: str, data_points: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Detect anomalies in asset data
        """
        anomalies = []
        
        for i, point in enumerate(data_points):
            # Simple statistical anomaly detection (mock)
            # In production, use trained LSTM model
            
            # Calculate z-score for temperature
            if 'temperature' in point:
                temp = point['temperature']
                if temp > 85 or temp < 30:  # Simple threshold
                    anomaly_score = min((abs(temp - 65) / 20), 1.0)
                    
                    if anomaly_score > self.threshold:
                        anomalies.append({
                            "index": i,
                            "timestamp": point.get('timestamp', datetime.utcnow().isoformat()),
                            "type": "temperature",
                            "value": temp,
                            "score": round(anomaly_score, 3),
                            "severity": "high" if anomaly_score > 0.85 else "medium"
                        })
            
            # Check voltage anomalies
            if 'voltage' in point:
                voltage = point['voltage']
                nominal = 400 if asset_id.startswith('T') else 220
                deviation = abs(voltage - nominal) / nominal
                
                if deviation > 0.05:  # 5% deviation
                    anomalies.append({
                        "index": i,
                        "timestamp": point.get('timestamp', datetime.utcnow().isoformat()),
                        "type": "voltage",
                        "value": voltage,
                        "score": round(deviation, 3),
                        "severity": "medium"
                    })
        
        return anomalies
    
    def train(self, training_data: List[Dict[str, Any]]):
        """
        Train the anomaly detection model
        """
        # In production, implement actual LSTM training
        print(f"Training anomaly detector with {len(training_data)} samples")
        pass
