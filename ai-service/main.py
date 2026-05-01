import random

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


class PredictionRequest(BaseModel):
    symbol: str | None = None
    stock_name: str | None = None
    name: str | None = None
    price: float | None = None
    change: float | None = None


app = FastAPI(title="InvestAI AI Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def health_check():
    return {"message": "InvestAI AI service is running"}


@app.post("/predict")
def predict(payload: PredictionRequest):
    stock_name = payload.symbol or payload.stock_name or payload.name or "UNKNOWN"
    symbol = stock_name.upper()
    recommendation = random.choice(["BUY", "SELL", "HOLD"])
    risk_level = random.choice(["LOW", "MEDIUM", "HIGH"])
    confidence = random.randint(55, 90)

    return {
        "symbol": symbol,
        "recommendation": recommendation,
        "riskLevel": risk_level,
        "confidence": confidence,
        "analysis": f"{symbol} prediction uses simple random demo logic for paper trading practice.",
    }
