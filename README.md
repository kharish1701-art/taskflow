# TaskFlow – Team Task & Project Management Tool

A Trello-style task management app built with the MERN stack (MongoDB, Express, React, Node.js).
Create boards, organize tasks into columns (To Do / In Progress / Done), and drag cards between
columns to track progress.

## Features
- JWT-based authentication (register/login)
- Create boards, invite teammates by email
- Create, edit, delete cards within columns
- Drag-and-drop cards between columns
- Comments on cards
- Due dates and labels support (schema-ready)

## Tech Stack
- **Frontend:** React, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT + bcrypt password hashing

---

## Local Setup

### 1. Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env: add your MongoDB URI (use MongoDB Atlas free tier) and a JWT secret
npm run dev
```
Backend runs on `http://localhost:5000`.

### 2. Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm start
```
Frontend runs on `http://localhost:3000`.

### 3. MongoDB Setup (free, 5 minutes)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas), create a free cluster.
2. Create a database user (username + password).
3. Under Network Access, allow access from anywhere (0.0.0.0/0) for development.
4. Copy the connection string into `backend/.env` as `MONGO_URI`.

---

## Deployment
- **Backend:** Deploy to [Render](https://render.com) — connect your GitHub repo, set the root
  directory to `backend`, add your environment variables (`MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`)
  in Render's dashboard.
- **Frontend:** Deploy to [Vercel](https://vercel.com) — connect your GitHub repo, set the root
  directory to `frontend`, add `REACT_APP_API_URL` pointing to your deployed Render backend URL.

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in and receive a JWT |
| GET | `/api/boards` | Get all boards for logged-in user |
| POST | `/api/boards` | Create a new board |
| GET | `/api/boards/:id` | Get a board with its cards |
| POST | `/api/boards/:id/members` | Add a teammate to a board |
| POST | `/api/cards` | Create a card |
| PUT | `/api/cards/:id` | Update / move a card |
| DELETE | `/api/cards/:id` | Delete a card |
| POST | `/api/cards/:id/comments` | Add a comment to a card |

---

## Future Enhancements (v2 — AI features)
- **Smart task suggestions:** use an LLM (e.g. Google Gemini API) to suggest task breakdowns from
  a short project description.
- **Auto-prioritization:** rank cards by urgency using due dates + a simple scoring model.
- **AI summary:** generate a daily/weekly summary of board activity for each user.

These can be added as a new `/api/ai` route + a service module calling the Gemini API, without
changing the existing schema — a good "v2" story to mention in interviews.
