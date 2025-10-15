import { useState, useCallback, useEffect } from 'react';
import {
    GameState,
    Direction,
    initializeGame,
    move,
    addRandomTile,
    canMove,
    hasWon,
    setBestScore,
    saveGameHistory,
    getGameHistory,
    clearGameHistory,
    GameHistory,
} from '../utils/gameUtils';

export const useGame = (initialSize: number = 4) => {
    const [gameState, setGameState] = useState<GameState>(() => initializeGame(initialSize));
    const [history, setHistory] = useState<GameHistory[]>([]);

    useEffect(() => {
        setHistory(getGameHistory());
    }, []);

    const makeMove = useCallback((direction: Direction) => {
        setGameState((prevState) => {
            if (prevState.isGameOver) return prevState;

            const { board: newBoard, scoreGained, moved } = move(prevState.board, direction);

            if (!moved) return prevState;

            saveGameHistory(prevState);
            setHistory(getGameHistory());

            const boardWithNewTile = addRandomTile(newBoard);
            const newScore = prevState.score + scoreGained;
            const gameOver = !canMove(boardWithNewTile);
            const won = hasWon(boardWithNewTile);

            if (newScore > prevState.bestScore) {
                setBestScore(prevState.size, newScore);
            }

            return {
                ...prevState,
                board: boardWithNewTile,
                score: newScore,
                bestScore: Math.max(newScore, prevState.bestScore),
                isGameOver: gameOver,
                hasWon: won,
            };
        });
    }, []);

    const restartGame = useCallback(
        (size?: number) => {
            const newSize = size || gameState.size;
            clearGameHistory();
            setHistory([]);
            setGameState(initializeGame(newSize));
        },
        [gameState.size]
    );

    const undoMove = useCallback(() => {
        const currentHistory = getGameHistory();
        if (currentHistory.length === 0) return;

        const previousState = currentHistory[0];
        const newHistory = currentHistory.slice(1);

        if (newHistory.length > 0) {
            localStorage.setItem('2048-history', JSON.stringify(newHistory));
        } else {
            clearGameHistory();
        }

        setHistory(newHistory);
        setGameState((prevState) => ({
            ...prevState,
            board: previousState.board,
            score: previousState.score,
            isGameOver: false,
            hasWon: hasWon(previousState.board),
        }));
    }, []);

    const changeBoardSize = useCallback(
        (size: number) => {
            restartGame(size);
        },
        [restartGame]
    );

    return {
        gameState,
        makeMove,
        restartGame,
        undoMove,
        changeBoardSize,
        canUndo: history.length > 0,
    };
};
