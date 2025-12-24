
# Telemedicine for Rural Healthcare

A full-stack telemedicine web application designed to bridge the healthcare gap in rural India.

## 🚀 Status: Academic Project Ready

## 🛠 Tech Stack

- **Frontend:** React.js + Vite, Tailwind CSS
- **Backend:** Node.js, Express.js, PostgreSQL
- **Security:** JWT Authentication, BCrypt
- **Features:** Role-based access, Appointment Booking, Inventory Management, Symptom Checker (Mock AI)

## 📂 Project Structure

- `client/`: React Frontend
- `server/`: Node.js Backend API

## ⚡ Quick Start

### 1. Database Setup
Ensure PostgreSQL is running. Create a database `telemedicine_db`.
The tables will be created by the provided schema.
You can run the schema manually:
```bash
psql -U postgres -d telemedicine_db -f server/db_schema.sql
```

### 2. Backend Setup
```bash
cd server
cp .env.example .env # (Or create .env with provided values)
npm install
npm run dev
```
Backend runs on `http://localhost:5000`.

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`.

## 🔑 Default Roles & Testing
Register via the UI to create users.

- **Patient Dashboard:** Book appointments, simplified symptom checker.
- **Doctor Dashboard:** View/Accept appointments, start video call (demo link).
- **Pharmacy Dashboard:** Add medicines, manage stock.
- **Admin Dashboard:** View platform stats.

## 📱 Features

1. **Multilingual Entry:** Language selection on start.
2. **Offline Mode:** Patient profile and appointment caching.
3. **Symptom Checker:** Rule-based suggestions.
4. **Responsive:** Mobile-first design.

---
**Note:** AI/ML features are rule-based for demonstration. WebRTC is a link placeholder.
