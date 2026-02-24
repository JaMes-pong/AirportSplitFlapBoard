# Split-Flap Flight Display

A realistic airport-style split-flap departure board that displays real-time flight information from Hong Kong International Airport.

![Split-Flap Display](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue) ![Vite](https://img.shields.io/badge/Vite-7.2-purple)

## Features

- Realistic split-flap animation mimicking airport departure boards
- Real-time flight data from Hong Kong International Airport
- Live clock display
- Auto-refresh every 30 seconds
- Paginated display (auto-rotates every 15 seconds)
- Sound effects when flight information changes
- Shows flights departing within the next 3 hours

## Tech Stack

### Frontend
- React 19
- TypeScript
- Vite
- [react-split-flap](https://github.com/hugomartins/react-split-flap) for flip animation
- Custom sound hook for audio feedback

### Backend
- Node.js
- Express
- CORS

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd me-split-flap-display
```

2. Install frontend dependencies:
```bash
cd frontend
npm install
```

3. Install backend dependencies:
```bash
cd backend
npm install
```

### Running the Application

1. Configure environment variables:
```bash
# Backend (copy from .env.example)
cp backend/.env.example backend/.env

# Frontend (copy from .env.example)
cp frontend/.env.example frontend/.env
```

2. Start the backend server (port 3000):
```bash
cd backend
node app.js
```

3. Start the frontend (port 5173):
```bash
cd frontend
npm run dev
```

4. Open your browser at `http://localhost:5173`

## Environment Variables

### Backend (.env)
| Variable | Description | Default |
|----------|-------------|---------|
| `CORS` | Allowed CORS origin | `http://localhost:5173` |

### Frontend (.env)
| Variable | Description | Default |
|----------|-------------|---------|
| `SERVER_BASE_URL` | Backend server URL | `http://localhost:3000` |

## Project Structure

```
me-split-flap-display/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Board.tsx     # Main board component
│   │   │   └── Board.css     # Board styles
│   │   ├── hooks/
│   │   │   └── useSound.ts   # Sound playback hook
│   │   └── utils/
│   │       └── index.ts      # Frontend utilities
│   └── package.json
│
└── backend/                  # Express backend
    ├── app.js                # Express server
    ├── utils/
    │   ├── index.js          # Flight data processing
    │   └── airports.json     # Airport codes data
    └── package.json
```

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `GET /` | Health check |
| `GET /get-flights-info` | Returns filtered flight departures |

## License

MIT
