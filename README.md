# Tic-Tac-Toe

A two-player Tic-Tac-Toe game built with React and Vite. The game tracks player turns, updates the board, checks winning combinations, and detects a draw.

## Features
- Two-player gameplay using X and O.
- Editable player names.
- Active-player indication.
- Win and draw detection.
- Game restart.
- Turn history.

## Tech Stack
- React
- JavaScript (ES modules)
- Vite
- CSS

## Getting Started

**Prerequisites:** Node.js and npm.

```bash
git clone https://github.com/Ishan-Tharusha/react.js-tic-tac-toe-project.git
cd react.js-tic-tac-toe-project
npm install
npm run dev
```

Open the local URL printed by Vite.

## Available Scripts
- `npm run dev` — start the development server.
- `npm run build` — create a production build.
- `npm run lint` — run ESLint.
- `npm run preview` — preview the production build.

## Implementation
The game state is managed with React state. The board is derived from the recorded turns, while the winning combinations are defined separately in `src/WINNING_COMBINATIONS.js`.