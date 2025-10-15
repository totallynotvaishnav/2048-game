export interface Tile {
    id: string;
    value: number;
    row: number;
    col: number;
    isNew?: boolean;
    isMerged?: boolean;
    mergedFrom?: Tile[];
}

export interface GameState {
    board: (Tile | null)[][];
    score: number;
    bestScore: number;
    isGameOver: boolean;
    hasWon: boolean;
    size: number;
}

export interface GameHistory {
    board: (Tile | null)[][];
    score: number;
}

export type Direction = 'up' | 'down' | 'left' | 'right';

export const createEmptyBoard = (size: number): (Tile | null)[][] => {
    return Array.from({ length: size }, () => Array(size).fill(null));
};

export const generateTileId = (): string => {
    return Math.random().toString(36).substr(2, 9);
};

export const addRandomTile = (board: (Tile | null)[][]): (Tile | null)[][] => {
    const emptyCells: { row: number; col: number }[] = [];

    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            if (!board[row][col]) {
                emptyCells.push({ row, col });
            }
        }
    }

    if (emptyCells.length === 0) return board;

    const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const value = Math.random() < 0.9 ? 2 : 4;

    const newBoard = board.map((row) => [...row]);
    newBoard[randomCell.row][randomCell.col] = {
        id: generateTileId(),
        value,
        row: randomCell.row,
        col: randomCell.col,
        isNew: true,
    };

    return newBoard;
};

export const initializeGame = (size: number): GameState => {
    let board = createEmptyBoard(size);
    board = addRandomTile(board);
    board = addRandomTile(board);

    return {
        board,
        score: 0,
        bestScore: getBestScore(size),
        isGameOver: false,
        hasWon: false,
        size,
    };
};

export const getBestScore = (size: number): number => {
    const stored = localStorage.getItem(`2048-best-${size}`);
    return stored ? parseInt(stored, 10) : 0;
};

export const setBestScore = (size: number, score: number): void => {
    const currentBest = getBestScore(size);
    if (score > currentBest) {
        localStorage.setItem(`2048-best-${size}`, score.toString());
    }
};

export const saveGameHistory = (gameState: GameState): void => {
    const history = getGameHistory();
    const newEntry: GameHistory = {
        board: gameState.board.map((row) => [...row]),
        score: gameState.score,
    };

    const updatedHistory = [newEntry, ...history.slice(0, 9)];
    localStorage.setItem('2048-history', JSON.stringify(updatedHistory));
};

export const getGameHistory = (): GameHistory[] => {
    const stored = localStorage.getItem('2048-history');
    return stored ? JSON.parse(stored) : [];
};

export const clearGameHistory = (): void => {
    localStorage.removeItem('2048-history');
};

const rotateBoardClockwise = (board: (Tile | null)[][]): (Tile | null)[][] => {
    const size = board.length;
    const rotated = createEmptyBoard(size);

    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            rotated[col][size - 1 - row] = board[row][col];
            if (rotated[col][size - 1 - row]) {
                rotated[col][size - 1 - row] = {
                    ...rotated[col][size - 1 - row]!,
                    row: col,
                    col: size - 1 - row,
                };
            }
        }
    }

    return rotated;
};

const moveTilesLeft = (
    board: (Tile | null)[][]
): { board: (Tile | null)[][]; scoreGained: number } => {
    const size = board.length;
    const newBoard = createEmptyBoard(size);
    let scoreGained = 0;

    for (let row = 0; row < size; row++) {
        const tiles = board[row].filter((tile) => tile !== null) as Tile[];
        let col = 0;

        for (let i = 0; i < tiles.length; i++) {
            const currentTile = tiles[i];

            if (i < tiles.length - 1 && currentTile.value === tiles[i + 1].value) {
                const mergedValue = currentTile.value * 2;
                newBoard[row][col] = {
                    id: generateTileId(),
                    value: mergedValue,
                    row,
                    col,
                    isMerged: true,
                    mergedFrom: [currentTile, tiles[i + 1]],
                };
                scoreGained += mergedValue;
                i++;
            } else {
                newBoard[row][col] = {
                    ...currentTile,
                    row,
                    col,
                    isNew: false,
                    isMerged: false,
                };
            }
            col++;
        }
    }

    return { board: newBoard, scoreGained };
};

export const move = (
    board: (Tile | null)[][],
    direction: Direction
): { board: (Tile | null)[][]; scoreGained: number; moved: boolean } => {
    let workingBoard = board.map((row) => [...row]);
    let rotations = 0;

    switch (direction) {
        case 'up':
            rotations = 3;
            break;
        case 'right':
            rotations = 2;
            break;
        case 'down':
            rotations = 1;
            break;
        case 'left':
        default:
            rotations = 0;
            break;
    }

    for (let i = 0; i < rotations; i++) {
        workingBoard = rotateBoardClockwise(workingBoard);
    }

    const { board: movedBoard, scoreGained } = moveTilesLeft(workingBoard);

    let finalBoard = movedBoard;
    for (let i = 0; i < (4 - rotations) % 4; i++) {
        finalBoard = rotateBoardClockwise(finalBoard);
    }

    const moved = !boardsEqual(board, finalBoard);

    return { board: finalBoard, scoreGained, moved };
};

const boardsEqual = (board1: (Tile | null)[][], board2: (Tile | null)[][]): boolean => {
    for (let row = 0; row < board1.length; row++) {
        for (let col = 0; col < board1[row].length; col++) {
            const tile1 = board1[row][col];
            const tile2 = board2[row][col];

            if (!tile1 && !tile2) continue;
            if (!tile1 || !tile2) return false;
            if (tile1.value !== tile2.value || tile1.row !== row || tile1.col !== col) {
                return false;
            }
        }
    }
    return true;
};

export const canMove = (board: (Tile | null)[][]): boolean => {
    const size = board.length;

    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            if (!board[row][col]) return true;
        }
    }

    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            const current = board[row][col];
            if (!current) continue;

            if (col < size - 1 && board[row][col + 1]?.value === current.value) {
                return true;
            }

            if (row < size - 1 && board[row + 1][col]?.value === current.value) {
                return true;
            }
        }
    }

    return false;
};

export const hasWon = (board: (Tile | null)[][]): boolean => {
    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            const tile = board[row][col];
            if (tile && tile.value >= 2048) {
                return true;
            }
        }
    }
    return false;
};

export const getTileColor = (value: number): string => {
    const colors: { [key: number]: string } = {
        2: 'tile-2',
        4: 'tile-4',
        8: 'tile-8',
        16: 'tile-16',
        32: 'tile-32',
        64: 'tile-64',
        128: 'tile-128',
        256: 'tile-256',
        512: 'tile-512',
        1024: 'tile-1024',
        2048: 'tile-2048',
    };

    return colors[value] || 'tile-super';
};

export const getTileTextColor = (value: number): string => {
    return value <= 4 ? 'text-gray-700' : 'text-white';
};
