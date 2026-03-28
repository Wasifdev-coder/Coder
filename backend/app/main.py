from fastapi import FastAPI, UploadFile, File, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from app.core.database import get_db, Base, engine
from app.services.ai_service import detector
from app.models.models import User, Crop, MarketPrice, DiseaseReport
from app.api.auth import router as auth_router
import socketio

# Initialize DB tables (optional for tests if DB is not available)
try:
    Base.metadata.create_all(bind=engine)
except Exception as e:
    print(f"Database connection failed: {e}. Skipping table creation.")

app = FastAPI(title="CropCare API")

# CORS Setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)

# Socket.io setup
sio = socketio.AsyncServer(async_mode='asgi', cors_allowed_origins='*')
socket_app = socketio.ASGIApp(sio, app)

@app.get("/")
def read_root():
    return {"message": "Welcome to CropCare API"}

@app.post("/api/detect-disease")
async def detect_disease(file: UploadFile = File(...), db: Session = Depends(get_db)):
    contents = await file.read()
    result = detector.detect(contents)

    # Optional: Log the report in DB (Mocked for now)
    # report = DiseaseReport(crop_type="Tomato", detected_disease=result['disease_name'], confidence=result['confidence'])
    # db.add(report)
    # db.commit()

    return result

@app.get("/api/market-prices")
def get_market_prices():
    # Mocked data for initial version
    return [
        {"crop": "Wheat", "price": 2200, "location": "Nagpur Mandi", "trend": "+2.5%"},
        {"crop": "Rice", "price": 3100, "location": "Raipur Mandi", "trend": "-1.2%"},
        {"crop": "Tomato", "price": 1800, "location": "Nashik Mandi", "trend": "+15.0%"},
        {"crop": "Potato", "price": 1400, "location": "Indore Mandi", "trend": "0.0%"},
    ]

@app.get("/api/weather-alerts/{user_id}")
def get_weather_alerts(user_id: int):
    # Mocked for demo
    return [
        {"type": "Warning", "message": "Heavy rainfall expected tomorrow. Avoid spraying pesticides."},
        {"type": "Info", "message": "Temperatures ideal for wheat sowing this week."}
    ]

# Socket.io Events
@sio.event
async def connect(sid, environ):
    print(f"Client connected: {sid}")

@sio.event
async def disconnect(sid):
    print(f"Client disconnected: {sid}")

@sio.event
async def message(sid, data):
    # Relay message from farmer to expert or vice versa
    print(f"Message from {sid}: {data}")
    await sio.emit('message', data, skip_sid=sid)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(socket_app, host="0.0.0.0", port=8000)
