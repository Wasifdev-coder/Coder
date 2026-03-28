# Product Specification: CropCare

## 1. Vision
CropCare is a production-ready platform designed to empower farmers with AI-driven insights, real-time data, and expert connectivity. The goal is to improve crop yields, reduce losses due to diseases, and provide better market access through a simple, accessible mobile-first interface.

## 2. Core Features

### 2.1 Crop Disease Detection
- **Description**: AI-powered identification of plant diseases from photos.
- **Functionality**:
    - Camera/Photo upload component with preview.
    - Server-side inference using a MobileNet model (PlantVillage dataset).
    - Result card showing disease name, confidence score, and treatment suggestions in simple language.

### 2.2 Weather Alerts & Dashboard
- **Description**: Real-time weather monitoring tailored for agriculture.
- **Functionality**:
    - Current weather and 5-day forecast using OpenWeatherMap API.
    - Crop-specific warnings (e.g., frost alerts, heavy rain warnings).

### 2.3 Market Prices
- **Description**: Localized market price tracking for crops.
- **Functionality**:
    - Mocked service for initial version (structured for future AGMARKNET/Scraper integration).
    - Price comparison charts and market trends.

### 2.4 Expert Chat
- **Description**: Real-time communication between farmers and agronomists.
- **Functionality**:
    - WhatsApp-style chat interface using Socket.io.
    - Farmer interface and basic Expert interface for demonstration.
    - Voice input for messages.

### 2.5 Offline Mode (PWA)
- **Description**: Continued access to critical information without an active internet connection.
- **Functionality**:
    - Progressive Web App (PWA) setup.
    - Offline caching of recent weather, prices, and disease reports.

### 2.6 Multi-language Support (i18n)
- **Description**: Accessibility for non-English speakers.
- **Languages**: English, Hindi, Urdu.
- **Implementation**: JSON-based i18n system for easy expansion.

### 2.7 Farmer-friendly UI
- **Description**: High accessibility design for rural users.
- **Design Principles**: Large buttons, high contrast, voice input for search and chat, minimal text.

## 3. Technical Architecture

### 3.1 Tech Stack
- **Frontend**: Next.js (React), Tailwind CSS, Lucide Icons, Socket.io-client.
- **Backend**: Python FastAPI, SQLAlchemy (PostgreSQL), Uvicorn.
- **Real-time**: python-socketio.
- **AI/ML**: TensorFlow (Keras) / TensorFlow Lite for server-side inference.
- **Database**: PostgreSQL.
- **Deployment**: Vercel (Frontend), Railway (Backend/DB).

### 3.2 Database Schema
- `users`: `id, name, phone, village, language_pref, created_at`
- `crops`: `id, name, season, ideal_temp, ideal_rainfall`
- `disease_reports`: `id, user_id, crop_type, image_url, detected_disease, confidence, reported_at`
- `weather_alerts`: `id, user_id, alert_type, message, sent_at`
- `market_prices`: `id, crop_id, price, market_location, date`
- `chat_messages`: `id, user_id, expert_id, message, response, created_at`

## 4. User Flows

### 4.1 Onboarding
1. Farmer enters phone number.
2. Receives mock OTP.
3. Enters OTP and completes profile (Name, Village, Language).

### 4.2 Disease Detection
1. Farmer clicks "Identify Disease".
2. Takes/uploads a photo.
3. System processes and displays results + treatments.

### 4.3 Expert Consultation
1. Farmer opens "Chat with Expert".
2. Types or uses voice input to ask a question.
3. Expert receives message and responds via Expert Panel.

## 5. Deployment & SEO
- **Frontend**: Deployed to Vercel with PWA manifest and service workers.
- **Backend**: Deployed to Railway with PostgreSQL instance.
- **SEO**: Meta tags optimized for "crop disease detection", "farmer weather alerts", "market prices".
- **Analytics**: Google Analytics integration.
- **Sitemap**: Auto-generated `sitemap.xml`.
