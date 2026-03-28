from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Welcome to CropCare API"}

def test_market_prices():
    response = client.get("/api/market-prices")
    assert response.status_code == 200
    assert isinstance(response.json(), list)
