# CropCare: Empowering Farmers with AI

CropCare is a production-ready, full-stack platform designed to provide farmers with essential digital tools. From AI-driven crop disease detection to real-time market prices and expert consultations, CropCare is built with accessibility and offline-first principles at its core.

## 🚀 Features

-   **AI Crop Disease Detection**: Identify plant diseases instantly with photo uploads (Server-side inference).
-   **Weather Dashboard**: Real-time forecasts and crop-specific alerts.
-   **Market Prices**: Track crop prices in local markets with trend analysis.
-   **Expert Chat**: Direct real-time communication with agronomists (Socket.io).
-   **Offline First (PWA)**: Works without an active internet connection.
-   **Multi-language Support**: English, Hindi, and Urdu (JSON-based i18n).
-   **Farmer-friendly UI**: Large buttons, voice input, and high-contrast design.

## 🛠 Tech Stack

### Frontend
-   **Framework**: Next.js 14+ (App Router)
-   **Styling**: Tailwind CSS
-   **Icons**: Lucide React
-   **State/Real-time**: Socket.io-client
-   **i18n**: next-intl / custom JSON-based
-   **PWA**: next-pwa

### Backend
-   **API**: Python FastAPI
-   **Database**: PostgreSQL
-   **ORM**: SQLAlchemy
-   **AI/ML**: TensorFlow / MobileNetV2
-   **Real-time**: python-socketio

## 📂 Project Structure

```text
/
├── frontend/           # Next.js application
│   ├── components/     # UI components (Camera, ResultCards, etc.)
│   ├── app/            # App Router pages
│   ├── public/         # PWA assets and static files
│   └── messages/       # i18n translation files
├── backend/            # FastAPI application
│   ├── app/
│   │   ├── api/        # API endpoints
│   │   ├── core/       # Config and security
│   │   ├── models/     # Database models
│   │   └── services/   # AI inference and business logic
│   ├── models/         # Pre-trained AI models
│   └── tests/          # Pytest suite
├── docker-compose.yml  # Local development setup
├── PRODUCT_SPEC.md     # Detailed product requirements
└── README.md           # Project overview
```

## 🛠 Getting Started

### Prerequisites
-   Node.js 18+
-   Python 3.10+
-   PostgreSQL (or Docker)

### Local Setup (Manual)

#### 1. Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your credentials
uvicorn app.main:app --reload
```

#### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env.local
# Edit .env.local with backend URL
npm run dev
```

### Local Setup (Docker)
```bash
docker-compose up --build
```

## 🌐 Deployment
-   **Frontend**: Recommended for [Vercel](https://vercel.com).
-   **Backend**: Recommended for [Railway](https://railway.app) or [Render](https://render.com).

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.
