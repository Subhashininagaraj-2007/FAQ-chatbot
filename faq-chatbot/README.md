# FAQ Chatbot – Powered by Claude AI

A beautiful, real AI-powered FAQ chatbot with 11 topic areas, built with React + Vite.

## Features
- 🤖 Real Claude AI (claude-sonnet-4-6) answers
- 🎨 Attractive gradient UI with topic-aware colors
- 💬 11 topic categories: General, E-commerce, Banking, Software, Health, Travel, Education, HR & Payroll, IT Support, Legal, Finance
- ✨ Typing indicator, message animations, copy button
- 📱 Light & dark mode support
- ⚡ Enter to send, Shift+Enter for new line

## Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Add your Anthropic API key
Create a `.env` file in the root folder:
```
VITE_ANTHROPIC_API_KEY=sk-ant-api03-your-key-here
```
Get your key at: https://console.anthropic.com

### 3. Update App.jsx to use env key
In `App.jsx`, find the fetch call and add the header:
```js
headers: {
  "Content-Type": "application/json",
  "x-api-key": import.meta.env.VITE_ANTHROPIC_API_KEY,
  "anthropic-version": "2023-06-01",
  "anthropic-dangerous-direct-browser-access": "true"
}
```

### 4. Start the dev server
```bash
npm run dev
```
Opens at http://localhost:3000

### 5. Build for production
```bash
npm run build
```
Output goes to `/dist` folder — deploy to Vercel, Netlify, or any static host.

## Project Structure
```
faq-chatbot/
├── App.jsx          # Main chatbot component (all logic + UI)
├── src/
│   └── main.jsx     # React entry point
├── index.html       # HTML shell with CSS variables
├── vite.config.js   # Vite configuration
├── package.json     # Dependencies
└── README.md        # This file
```

## Tech Stack
- React 18
- Vite 5
- Claude Sonnet 4.6 API (Anthropic)
- Tabler Icons (webfont)
- CSS Variables (light/dark mode)
