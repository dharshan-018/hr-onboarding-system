# Onboarding Documentation App (MERN Stack)

A full-stack HR Onboarding Documentation page built with MongoDB, Express, React, and Node.js.
Styled to match the DelveAnt CRM color scheme (white sidebar, purple accent).

---

## Project Structure

```
onboarding-app/
├── backend/
│   ├── models/
│   │   ├── Onboarding.js
│   │   └── Documentation.js
│   ├── routes/
│   │   ├── onboarding.js
│   │   └── documentation.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── Sidebar.js
    │   ├── pages/
    │   │   └── OnboardingPage.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

---

## Setup & Run

### Prerequisites
- Node.js installed
- MongoDB running locally (or MongoDB Atlas URI)

---

### Step 1 — Backend Setup

```bash
cd onboarding-app/backend
npm install
```

Create a `.env` file (copy from `.env.example`):
```
MONGO_URI=mongodb://localhost:27017/onboardingDB
PORT=5000
```

Start the backend:
```bash
node server.js
```
You should see:
```
✅ MongoDB connected
🚀 Server running on port 5000
```

---

### Step 2 — Frontend Setup

Open a **new terminal**:
```bash
cd onboarding-app/frontend
npm install
npm start
```

Browser opens at: **http://localhost:3000**

---

## Features

### New Onboarding List
- Add new employee onboarding entries
- Fields: Name, Employee ID, Department, Position, Start Date, Email, Phone, Status
- Edit and Delete each entry
- Search by name, ID, or department
- Status badges: Pending / In Progress / Completed

### Documentation Status
- Track HR documents per employee
- Document types: Offer Letter, ID Proof, PAN Card, Bank Details, etc.
- Status tracking: Not Submitted / Submitted / Verified / Rejected
- Add remarks and submission/verification dates
- Edit and Delete each record

### UI
- Matches DelveAnt CRM style (white sidebar, purple #7c3aed accent)
- Collapsible accordion sections (exactly like reference image)
- Modal forms for Add/Edit
- Responsive layout

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | /api/onboarding | Get all onboarding entries |
| POST   | /api/onboarding | Create new entry |
| PUT    | /api/onboarding/:id | Update entry |
| DELETE | /api/onboarding/:id | Delete entry |
| GET    | /api/documentation | Get all doc records |
| POST   | /api/documentation | Create doc record |
| PUT    | /api/documentation/:id | Update doc record |
| DELETE | /api/documentation/:id | Delete doc record |
