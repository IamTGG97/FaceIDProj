# FaceID Scan - LinkedIn Face Recognition

A real-time face recognition system that scans faces and identifies matches from a consent-based database with LinkedIn profile information.

## Project Structure
FaceIDProj/
├── node-backend/ (Express.js + Socket.IO, Port 3000)
├── python-backend/ (FastAPI + face_recognition, Port 5000)
├── static/uploads/ (Uploaded photos)
└── README.md

## Tech Stack

- **Frontend**: HTML/CSS/JavaScript (served from Node.js)
- **Backend**: Node.js (Express.js) + Python (FastAPI)
- **Face Recognition**: Python face_recognition library (dlib)
- **Database**: PostgreSQL with pgvector extension
- **Real-time**: Socket.IO

## Prerequisites

1. **Node.js** (v16+)
2. **Python** (3.9+)
3. **PostgreSQL** (with pgvector extension)

## Setup Instructions

### 1. Clone & Install Dependencies

```bash
# Node backend
cd node-backend
npm install

# Python backend
cd ../python-backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt```

### 2. Database Setup
CREATE DATABASEW faceidscan;
-- (more setup later)

### 3. Environment Variables
Copy .env files from each backend folder and customize with your credentials
Never commit .env files

### 4. Run the Servers
# Terminal 1: Python backend
cd python-backend
uvicorn app.main:app --port 5000 --reload

# Terminal 2: Node backend
cd node-backend
npm run dev

Features (Planned)
 ~Project structure
 PostgreSQL schema with consent tracking
 Python face encoding API
 Node.js OAuth login
 Photo upload + face encoding
 Real-time scanner with Socket.IO
 Profile popup display
 Account deletion