# ChatApp — Real-Time WebSocket Chat

🔗 **Live demo:** https://chatapp-neon-delta.vercel.app

A real-time chat application built with native WebSockets — no polling, no third-party chat SDK. Messages broadcast instantly to every connected client the moment they're sent.

## Features

- 💬 **Real-time messaging** — messages broadcast instantly to all connected users via WebSockets
- 🔒 **Unique usernames** — the server rejects a username if it's already active in the chat
- 👋 **Join/leave notifications** — the room is notified when someone connects or disconnects
- ⚡ **No page refresh, no polling** — a persistent WebSocket connection keeps everyone in sync live

## Tech Stack

- **Backend:** Python, FastAPI, native WebSockets (`fastapi.WebSocket`)
- **Frontend:** React
- **Deployment:** Vercel (frontend), backend hosted separately

## How It Works

1. A user connects to the backend via a WebSocket at `/ws/{username}`
2. The server checks if that username is already active — if so, the connection is rejected with an error
3. Once connected, the server broadcasts a "joined the chat" message to everyone in the room
4. Any message a user sends is broadcast instantly to all currently connected clients
5. When a user disconnects, the server broadcasts a "left the chat" message and removes them from the active connections list

This is a single shared chat room — all connected users see the same conversation in real time.

## Running Locally

**Backend:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate   # Windows
# source venv/bin/activate   # macOS/Linux

pip install -r requirements.txt
uvicorn main:app --reload
