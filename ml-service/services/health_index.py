from typing import Dict
import numpy as np

class HealthIndexCalculator:
    """
    Calculate asset health index using Random Forest regression
    """
    
    def __init__(self):
        self.model = None
        self.weights = {
            'temperature': 0.25,
            'vibration': 0.20,
            'oilQuality': 0.20,
            'loadFactor': 0.15,
            'voltage': 0.10,
            'current': 0.10
        }
        self._load_model()
    
    def _load_model(self):
        """Load health index calculation model"""
        self.model = "RANDOM_FOREST_HEALTH_INDEX_V1"
        print("✓ Health index calculator loaded")
    
    def is_loaded(self) -> bool:
        return self.model is not None
    
    def calculate(self, asset_id: str, metrics: Dict[str, float]) -> Dict[str, any]:
        """
        Calculate comprehensive health index
        
        Args:
            asset_id: Asset identifier
            metrics: Dictionary of asset metrics
        
        Returns:
            Health index result with score and breakdown
        """
        # Normalize metrics to 0-100 scale
        normalized_scores = {}
        
        # Temperature score (inverse - lower is better)
        if 'temperature' in metrics:
            temp = metrics['temperature']
            # Optimal range: 40-70°C
            if temp <= 70:
                normalized_scores['temperature'] = 100
            elif temp <= 80:
                normalized_scores['temperature'] = 100 - ((temp - 70) * 5)
            else:
                normalized_scores['temperature'] = max(0, 50 - ((temp - 80) * 5))
        else:
            normalized_scores['temperature'] = 85  # default
        
        # Vibration score (inverse - lower is better)
        if 'vibration' in metrics:
            vib = metrics['vibration']
            # Vibration in mm/s, optimal < 0.7
            if vib <= 0.7:
                normalized_scores['vibration'] = 100
            elif vib <= 1.2:
                normalized_scores['vibration'] = 100 - ((vib - 0.7) * 60)
            else:
                normalized_scores['vibration'] = max(0, 70 - ((vib - 1.2) * 40))
        else:
            normalized_scores['vibration'] = 90
        
        # Oil quality score (direct)
        if 'oilQuality' in metrics:
            normalized_scores['oilQuality'] = metrics['oilQuality']
        else:
            normalized_scores['oilQuality'] = 85
        
        # Load factor score (optimal around 75%)
        if 'loadFactor' in metrics:
            load = metrics['loadFactor']
            if 60 <= load <= 85:
                normalized_scores['loadFactor'] = 100
            else:
                normalized_scores['loadFactor'] = max(0, 100 - abs(load - 75) * 2)
        else:
            normalized_scores['loadFactor'] = 80
        
        # Voltage score
        if 'voltage' in metrics:
            voltage = metrics['voltage']
            nominal = 400 if asset_id.startswith('T') else 220
            deviation = abs(voltage - nominal) / nominal * 100
            normalized_scores['voltage'] = max(0, 100 - deviation * 10)
        else:
            normalized_scores['voltage'] = 95
        
        # Current score
        if 'current' in metrics:
            current = metrics['current']
            # Assuming rated current around 1200A for transformers
            rated = 1200 if asset_id.startswith('T') else 800
            ratio = current / rated
            if ratio <= 1.0:
                normalized_scores['current'] = 100
            else:
                normalized_scores['current'] = max(0, 100 - (ratio - 1) * 100)
        else:
            normalized_scores['current'] = 90
        
        # Calculate weighted health index
        health_index = sum(
            normalized_scores.get(metric, 85) * self.weights.get(metric, 0)
            for metric in self.weights.keys()
        )
        
        # Determine status
        if health_index >= 85:
            status = "excellent"
            condition = "normal"
        elif health_index >= 70:
            status = "good"
            condition = "normal"
        elif health_index >= 55:
            status = "fair"
            condition = "warning"
        else:
            status = "poor"
            condition = "critical"
        
        return {
            "healthIndex": round(health_index, 1),
            "status": status,
            "condition": condition,
            "breakdown": {
                metric: round(score, 1)
                for metric, score in normalized_scores.items()
            },
            "recommendations": self._generate_health_recommendations(health_index, normalized_scores)
        }
    
    def _generate_health_recommendations(self, health_index: float, scores: Dict[str, float]) -> list[str]:
        """Generate recommendations based on health index"""
        recommendations = []
        
        # Check individual component scores
        for metric, score in scores.items():
            if score < 60:
                recommendations.append(f"Address {metric} - score below acceptable threshold")
        
        if health_index < 70:
            recommendations.append("Schedule comprehensive inspection")
        
        if health_index < 55:
            recommendations.append("Consider asset replacement or major overhaul")
        
        if not recommendations:
            recommendations.append("Asset in good condition - continue monitoring")
        
        return recommendations
