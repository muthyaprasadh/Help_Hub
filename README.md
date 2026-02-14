# HelpHub - Community Help Platform

HelpHub is a production-ready WEB APPLICATION that connects people who need help with nearby volunteers. It features real-time chat, a two-step verification rewards system, and a community-driven help ecosystem.

## ✨ Features

- **Auth System**: Integrated login/registration for all community members (no fixed roles).
- **Help Requests**: Post tasks with categories, urgency levels, and location detection.
- **Volunteer Dashboard**: Real-time list of nearby requests with interactive map integration.
- **Two-Step Completion**: Secure verification where volunteers mark tasks as "Pending" and seekers confirm "Completed" to grant rewards.
- **Real-time Chat**: Socket.IO powered instant messaging for every request.
- **Rewards & Badges**: Earn HelpCoins for altruistic actions and unlock achievement badges.
- **Wallet Architecture**: Track HelpCoin earnings and transaction history.
- **Modern UI**: Clean, premium design built with vanilla CSS and Lucide React.

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS (Design Foundation), Lucide React, Socket.IO Client, Axios.
- **Backend**: Node.js, Express.js, Socket.IO, JWT, Mongoose.
- **Database**: MongoDB.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB (Running locally on `mongodb://localhost:27017/helphub`)

### 1. Backend Setup
```bash
cd backend
npm install
# Create .env file with:
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/helphub
# JWT_SECRET=helphub_secret_key_123
# CLIENT_URL=http://localhost:5173

npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 📜 Key API Endpoints

- `POST /api/auth/register` - Create new account
- `POST /api/auth/login` - Authenticate user
- `GET /api/requests` - Fetch all open help requests
- `POST /api/requests` - Post a new help request
- `PUT /api/requests/:id/accept` - Accept a task nearby
- `PUT /api/requests/:id/complete` - Two-step completion (Phase 1: Volunteer finish -> Phase 2: Seeker confirm)
- `GET /api/rewards` - Get earned HelpCoins and unlocked badges
- `GET /api/wallet` - Get transaction history and coin balance

## 🏗️ Folder Structure
```
helphub/
├── backend/
│   ├── models/       # Mongoose Schemas (User, Request, Wallet)
│   ├── routes/       # API endpoints (Auth, Request, Reward, Wallet)
│   ├── middleware/   # JWT Auth middleware
│   └── server.js     # Express server & Socket.io setup
└── frontend/
    ├── src/
    │   ├── components/ # Navbar, ProtectedRoute, etc.
    │   └── pages/      # Home, Dashboard, Chat, Wallet, etc.
```

## 🏆 Innovation Points
- **Role-Neutral Design**: Anyone can help or be helped from a single account, fostering a true community spirit.
- **Verified Completion**: Rewards are only issued once the seeker explicitly confirms the volunteer's help, preventing spam.
- **Map-First Experience**: Interactive location picking and nearby task detection for real-world utility.
- **Gamification**: HelpCoins and Badges (Helper, Super Volunteer, etc.) to incentivize community participation.
