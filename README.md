# NyayaPradata / NyayaSetu 

An AI-powered Court Judgment Intelligence & Compliance Tracking System built for CCMS (Court Case Monitoring System).

---

## Problem Statement

Karnataka’s CCMS automatically fetches court judgment PDFs, but:
- Legal officers manually read 50–200 page documents
- Key directives are buried inside long judgments
- Compliance tracking is slow and error-prone
- No structured view of obligations or deadlines

---

## Solution

NyayaPradata introduces an AI layer that automatically:

1. Extracts enforceable legal directives from judgments
2. Identifies responsible departments
3. Infers deadlines
4. Generates structured compliance tasks
5. Enables human verification before approval
6. Provides a role-based dashboard system

---

## Core Features

### AI PDF Processing
- Upload court judgment PDFs
- Extract directives using LLM
- Separate:
  - Binding directives
  - Observations

---

### Action Plan Generation
Each directive includes:
- Action required
- Responsible party
- Deadline
- Source text from PDF

---

### Role-Based System

#### User
- Upload PDFs
- View assigned directives
- Track status:
  - Pending
  - Approved
  - Rejected

#### Admin
- View all users
- Filter directives by user/status
- Approve / reject directives
- Raise high-priority tickets
- Create new users (admin/user roles)

---

### Ticket System
- Pending directives can be escalated as tickets
- Admin prioritizes urgent compliance actions

---

## Architecture
Frontend (React)
↓
FastAPI Backend
↓
AI Extraction Layer (Gemini)
↓
MongoDB Database

---

## Tech Stack

### Frontend
- React
- Axios
- CSS

### Backend
- FastAPI
- Uvicorn
- PyMongo
- Passlib (bcrypt)

### AI Layer
- Google Gemini API (Flash model)

### Database
- MongoDB Atlas

---

## Setup Instructions

### 1. Clone Repo
git clone <repo-url>
cd nyayapradata

### 2. Backend Setup
cd backend
pip install -r requirements.txt

MONGO_URL=your_mongodb_uri
GEMINI_API_KEY=your_api_key

uvicorn main:app --reload

### 3. Frontend Setup
cd frontend
npm install
npm start

## Deployment
Backend → Railway
Frontend → Vercel
Database → MongoDB Atlas

## Impact
- Compliance time reduced from days → hours
- Eliminates missed legal directives
- Full audit trail of all decisions
- Improves governance transparency

## Security
- Passwords hashed using bcrypt
- Role-based access control
- Admin-only critical actions

## Future Improvements
- JWT authentication
- Real-time notifications
- PDF highlighting UI
- Multi-department workflows
- AI confidence-based auto-approval
