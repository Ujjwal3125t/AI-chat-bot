# AI Chatbot — Gemini API Integration

A full-stack AI chatbot web application powered by Google Gemini API with real-time, context-aware responses.

## Tech Stack

- **Frontend:** React.js + Tailwind CSS + Vite
- **Backend:** Node.js + Express.js
- **AI:** Google Gemini API
- **HTTP:** Axios

## Quick Start

### 1. Backend

```bash
cd backend
npm install
# Add your Gemini API key to .env
npm run dev
```

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

### 3. Environment Variables

Create `backend/.env`:

```
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

Get your API key at: https://aistudio.google.com/app/apikey

## Features

- Real-time chat interface (ChatGPT-style)
- Gemini API integration for intelligent responses
- Context-aware conversation history
- Multiple chat sessions with sidebar
- Loading animation while fetching
- Error handling (API failure, timeout, invalid key)
- Responsive, modern dark-themed UI
- Auto-expanding input with Enter/Shift+Enter support
- Copy-to-clipboard for bot responses
