# Chess Game

A real-time multiplayer chess game built with React and WebSocket.

## Project Structure

```
├── backend1/       # WebSocket server for game logic
│   └── src/
│       ├── Game.ts         # Chess game logic
│       ├── GameManager.ts  # Manages multiple game sessions
│       ├── index.ts        # Server entry point
│       └── Messages.ts     # WebSocket message types
│
└── chess-fe/       # React frontend
    └── src/
        ├── components/     # UI components (ChessBoard, Button)
        ├── hooks/          # Custom hooks (UseSocket)
        └── pages/          # Page components (Game, Landing)
```

## Tech Stack

### Backend
- Node.js
- TypeScript
- WebSocket

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd chess
   ```

2. **Install backend dependencies**
   ```bash
   cd backend1
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../chess-fe
   npm install
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend1
   npm run dev
   ```

2. **Start the frontend development server**
   ```bash
   cd chess-fe
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## Features

- Real-time multiplayer chess
- WebSocket-based communication
- Interactive chess board UI
- Game state management

