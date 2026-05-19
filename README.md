<div align="center">

# ⚡ CodeSync

### Realtime Collaborative Coding for Developers

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-4.8-010101?style=flat-square&logo=socket.io)](https://socket.io)
[![Yjs](https://img.shields.io/badge/Yjs-CRDT-22C55E?style=flat-square)](https://yjs.dev)
[![Monaco](https://img.shields.io/badge/Monaco-Editor-007ACC?style=flat-square)](https://microsoft.github.io/monaco-editor/)

*Code together, instantly. No setup, no conflicts — just realtime collaboration.*

</div>

---

## 🎯 Overview

**CodeSync** is a production-grade realtime collaborative coding platform that enables developers to code together seamlessly. Built with CRDT technology (Yjs), it guarantees conflict-free editing across multiple users with sub-50ms latency.

### Key Features

- **🔄 Realtime Sync** — CRDT-powered editing with zero merge conflicts
- **👥 Multiplayer Cursors** — See teammates' cursors, selections, and presence
- **🏠 Room System** — Create rooms, share links, collaborate instantly
- **🎨 Multi-Language** — 22+ language syntaxes with Monaco Editor
- **🌗 Theme Toggle** — Dark and light editor themes
- **📱 Responsive** — Works on desktop and tablet

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Frontend                          │
│  React + Vite + Tailwind CSS v4                     │
│  ┌──────────┐  ┌──────────┐  ┌───────────────────┐ │
│  │  Monaco   │  │  Y.Doc   │  │ SocketIOProvider  │ │
│  │  Editor   │◄─┤  (CRDT)  ├──┤  (y-socket.io)   │ │
│  └──────────┘  └──────────┘  └────────┬──────────┘ │
└──────────────────────────────────────┬──────────────┘
                                       │ WebSocket
┌──────────────────────────────────────┴──────────────┐
│                    Backend                           │
│  Node.js + Express + Socket.IO                      │
│  ┌──────────────┐  ┌─────────────────────────────┐  │
│  │  YSocketIO   │  │  Room Handler (presence)    │  │
│  │  (auto sync) │  │  REST API (room CRUD)       │  │
│  └──────────────┘  └─────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

### How CRDT Sync Works

1. User types in Monaco Editor
2. `y-monaco` binding converts edit → Yjs operation on `Y.Text`
3. `SocketIOProvider` sends binary-encoded update via WebSocket
4. Backend `YSocketIO` broadcasts update to all room peers
5. Remote clients apply update → Monaco model updates automatically
6. **Result**: All clients converge to identical state — mathematically guaranteed

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### 1. Clone & Install

```bash
git clone https://github.com/your-username/codesync.git
cd codesync

# Install backend
cd backend && npm install

# Install frontend
cd ../frontend && npm install
```

### 2. Environment Setup

```bash
# Backend (.env already provided for development)
# frontend/.env already provided for development
```

### 3. Run Development Servers

```bash
# Terminal 1 — Backend (port 3001)
cd backend && npm run dev

# Terminal 2 — Frontend (port 5173)
cd frontend && npm run dev
```

### 4. Open & Collaborate

1. Open `http://localhost:5173`
2. Click **"Start Coding"** to create a room
3. Copy the URL and open in another tab/browser
4. Start coding together! 🎉

---

## 🐳 Docker Deployment

```bash
docker-compose up --build
```

Frontend: `http://localhost`  
Backend: `http://localhost:3001`

---

## 📁 Project Structure

```
codesync/
├── backend/
│   ├── server.js              # Express + Socket.IO + YSocketIO
│   ├── config/index.js        # Environment config
│   ├── socket/roomHandler.js  # Room lifecycle events
│   ├── controllers/           # REST API endpoints
│   ├── middleware/             # CORS, rate limiting
│   ├── utils/logger.js        # Structured logging
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── pages/             # Landing, EditorPage
│   │   ├── components/
│   │   │   ├── landing/       # Hero, Features, HowItWorks, etc.
│   │   │   └── editor/        # CollaborativeEditor, Navbar, Sidebar
│   │   ├── layouts/           # EditorLayout (IDE shell)
│   │   ├── hooks/             # useYjs, usePresence, useRoom
│   │   ├── store/             # Zustand state management
│   │   ├── services/          # Socket.IO client
│   │   ├── utils/             # Colors, languages
│   │   └── animations/        # Framer Motion presets
│   ├── vite.config.js
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Editor | Monaco Editor | Code editing with IntelliSense |
| CRDT | Yjs + y-monaco | Conflict-free collaborative state |
| Transport | Socket.IO + y-socket.io | WebSocket sync |
| Frontend | React 19 + Vite | Component UI |
| Styling | Tailwind CSS v4 | Utility-first CSS |
| Animation | Framer Motion | Micro-interactions |
| State | Zustand | Lightweight state management |
| Backend | Express 5 + Node.js | REST API + WebSocket server |
| Icons | Lucide React | Consistent iconography |

---

## 🔮 Roadmap

- [ ] JWT authentication & protected rooms
- [ ] Multi-file projects with file tree
- [ ] Integrated terminal
- [ ] AI copilot integration
- [ ] Voice chat rooms
- [ ] Collaborative whiteboard
- [ ] GitHub integration
- [ ] Persistent project storage
- [ ] Redis adapter for horizontal scaling

---

## 📄 License

MIT

---

<div align="center">

Made with ❤️ by developers, for developers.

**[⬆ Back to top](#-codesync)**

</div>
