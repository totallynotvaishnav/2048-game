# 2048 Game

A modern, feature-rich implementation of the classic 2048 puzzle game built with React and TypeScript. This implementation includes configurable board sizes, smooth animations, undo functionality, and follows functional programming principles.This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

![2048 Game](https://img.shields.io/badge/React-18.2.0-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-4.9.5-blue) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3.0-38B2AC)

## 📋 Table of Contents

-   [Features](#-features)

-   [Installation](#-installation)
-   [Running the Game](#-running-the-game)

-   [Gameplay Instructions](#-gameplay-instructions)

-   [Implementation Details](#-implementation-details)

-   [Project Structure](#-project-structure)

-   [Technologies Used](#-technologies-used)

-   [Assignment Specifications](#-assignment-specifications)

## ✨ Features

-   **Configurable Board Sizes**: Play on 3×3, 4×4, 5×5, 6×6, or 8×8 grids

-   **Multiple Control Methods**:

    -   Keyboard arrow keys

    -   Touch/swipe gestures for mobile devices

    -   On-screen buttons

-   **Undo Functionality**: Revert your last 10 moves

-   **Score Tracking**:

    -   Current score display

    -   Best score persistence per board size (stored in localStorage)

-   **Responsive Design**: Optimized for desktop and mobile devices

-   **Smooth Animations**: CSS transitions for tile movements and merges

-   **Game States**: Win modal (reaching 2048) and game over detection

-   **Accessibility**: ARIA labels and keyboard navigation support

-   **Help System**: In-game instructions and controls guide

## 🚀 Installation

## Learn More

### Prerequisites

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

-   **Node.js** (version 14 or higher)

-   **npm** (version 6 or higher) or **yarn**To learn React, check out the [React documentation](https://reactjs.org/).

### Steps

1. **Clone the repository** (or navigate to the project directory):

    ```bash
    cd /Users/vaishnavnair/Documents/exponent-assignment/frontend
    ```

2. **Install dependencies**:

    ```bash
    npm install
    ```

    or

    ```bash
    yarn install
    ```

3. **Verify installation**:
    ```bash
    npm list react react-dom typescript
    ```

---

## 🎮 Running the Game

### Development Mode

Start the development server with hot-reloading:

```bash
npm start
```

The game will automatically open in your default browser at [http://localhost:3000](http://localhost:3000).

### Production Build

Create an optimized production build:

```bash
npm run build
```

The build artifacts will be stored in the `build/` directory, ready for deployment.

### Run Tests

Execute the test suite:

```bash
npm test
```

---

## 🎯 Gameplay Instructions

### Objective

Combine numbered tiles to create a tile with the value **2048**!

### How to Play

1. **Select Board Size**: Choose your preferred board size (3×3 to 8×8) from the configurator at the top
2. **Move Tiles**: Use arrow keys, swipe gestures, or on-screen buttons to slide tiles
3. **Merge Tiles**: When two tiles with the same number touch, they merge into one tile with their sum
4. **Reach 2048**: Keep merging tiles to reach the 2048 tile (or beyond!)
5. **Game Over**: The game ends when no more moves are possible

### Controls

#### Keyboard

-   **Arrow Keys** (↑ ↓ ← →): Move tiles in the corresponding direction
-   **R**: Restart the game
-   **U**: Undo the last move
-   **?**: Open help modal

#### Touch/Mouse

-   **Swipe**: Swipe in any direction to move tiles (mobile)
-   **Click Buttons**: Use the New Game and Undo buttons
-   **Click Board Size**: Tap size buttons to change board dimensions

### Scoring

-   Each merge adds the value of the resulting tile to your score
-   Example: Merging two **8** tiles gives you **16** points
-   Your best score is saved per board size

---

## 🏗️ Implementation Details

### Architecture Overview

The project follows a **modular, functional programming architecture** with clear separation of concerns:

```
Frontend Architecture
├── Components (UI Layer)
├── Hooks (State Management)
└── Utils (Pure Game Logic)
```

### Functional Programming Principles

#### 1. **Pure Functions**

All core game logic functions are pure (no side effects, deterministic):

```typescript
// Example: Move function
export const move = (
    board: (Tile | null)[][],
    direction: Direction
): { board: (Tile | null)[][]; scoreGained: number; moved: boolean } => {
    // Pure transformation - returns new board, never mutates input
    let workingBoard = board.map((row) => [...row]);
    // ... logic
    return { board: finalBoard, scoreGained, moved };
};
```

#### 2. **Immutable Data Structures**

State is never mutated directly; always create new objects:

```typescript
// Creating new board state
const newBoard = board.map((row) => [...row]);
newBoard[row][col] = { ...tile, isNew: true };
```

#### 3. **Function Composition**

Complex operations built from simpler functions:

```typescript
// Move = Rotate + MoveLeft + Rotate Back
workingBoard = rotateBoardClockwise(workingBoard);
const { board: movedBoard } = moveTilesLeft(workingBoard);
finalBoard = rotateBoardClockwise(movedBoard);
```

### Key Components

#### **useGame Hook** (`hooks/useGame.ts`)

Central state management hook handling:

-   Game state (board, score, game over status)
-   Move execution with score calculation
-   Undo/redo functionality with history tracking
-   Board size configuration

#### **Game Utils** (`utils/gameUtils.ts`)

Pure functions for game logic:

-   `initializeGame(size)`: Creates initial game state
-   `move(board, direction)`: Executes tile movements
-   `addRandomTile(board)`: Spawns new tiles (90% chance of 2, 10% chance of 4)
-   `canMove(board)`: Checks if any valid moves exist
-   `hasWon(board)`: Detects winning condition (2048 tile)

#### **Board Component** (`components/Board.tsx`)

Renders the game grid with:

-   Dynamic sizing based on board dimensions
-   Responsive tile sizing (adjusts for different board sizes)
-   Layered rendering (grid background + tiles)

#### **Control Hooks**

-   `useKeyboardControls`: Handles keyboard input
-   `useTouchControls`: Handles swipe gestures with touch events

### State Persistence

The game persists data in `localStorage`:

```typescript
// Best scores per board size
localStorage.setItem(`2048-best-${size}`, score.toString());

// Move history for undo functionality (last 10 moves)
localStorage.setItem('2048-history', JSON.stringify(history));
```

### Tile Movement Algorithm

1. **Rotation Strategy**: Convert all directions to "left" movement

    - Up → Rotate 3× → Move Left → Rotate 1×
    - Right → Rotate 2× → Move Left → Rotate 2×
    - Down → Rotate 1× → Move Left → Rotate 3×

2. **Merge Logic**:

    - Compress tiles to remove gaps
    - Merge adjacent tiles with same value
    - Mark merged tiles to prevent double-merging

3. **Animation**: CSS transitions triggered by position changes

---

## 📁 Project Structure

```
frontend/
├── public/                 # Static assets
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/        # React UI components
│   │   ├── Board.tsx     # Main game board
│   │   ├── Tile.tsx      # Individual tile component
│   │   ├── Grid.tsx      # Background grid
│   │   ├── Configurator.tsx  # Board size selector
│   │   ├── Controls.tsx  # New Game & Undo buttons
│   │   ├── ScoreBoard.tsx    # Score display
│   │   ├── GameOverModal.tsx # Win/Loss modal
│   │   ├── Modal.tsx     # Generic modal component
│   │   ├── HelpButton.tsx    # Help trigger
│   │   ├── HelpContent.tsx   # Help instructions
│   │   └── Instructions.tsx  # Gameplay guide
│   ├── hooks/            # Custom React hooks
│   │   ├── useGame.ts    # Game state management
│   │   ├── useKeyboardControls.ts
│   │   └── useTouchControls.ts
│   ├── utils/            # Pure utility functions
│   │   └── gameUtils.ts  # Core game logic
│   ├── App.tsx           # Root component
│   ├── index.tsx         # Entry point
│   └── index.css         # Global styles (Tailwind)
├── tailwind.config.js    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── package.json          # Dependencies
```

---

## 🛠️ Technologies Used

-   **React 18.2.0**: UI library with hooks
-   **TypeScript 4.9.5**: Type-safe JavaScript
-   **Tailwind CSS 3.3.0**: Utility-first CSS framework
-   **Create React App**: Build tooling and configuration
-   **CSS Transitions**: Smooth tile animations
-   **LocalStorage API**: Data persistence

---

## ✅ Assignment Specifications

This implementation fully satisfies all hiring assignment requirements:

| Specification                         | Status | Implementation                                                |
| ------------------------------------- | ------ | ------------------------------------------------------------- |
| **Board size configurable (Y×Y)**     | ✅     | Configurator component with 5 size options (3×3 to 8×8)       |
| **Functional programming principles** | ✅     | Pure functions, immutable data, no side effects in core logic |
| **Dynamic GUI updates**               | ✅     | React state management with automatic re-renders              |
| **Score tracking & display**          | ✅     | Real-time score updates, best score per board size            |
| **Game restart from GUI**             | ✅     | New Game button + keyboard shortcut (R)                       |
| **Modular, reusable, readable code**  | ✅     | Component-based architecture, clear separation of concerns    |

### Bonus Features Implemented

-   ✨ Undo functionality with move history
-   ✨ Multiple control methods (keyboard, touch, buttons)
-   ✨ Win detection modal
-   ✨ Responsive design for all screen sizes
-   ✨ Accessibility features (ARIA labels, keyboard navigation)
-   ✨ Help system with instructions
-   ✨ Smooth animations and transitions
