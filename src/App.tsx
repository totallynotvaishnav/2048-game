import React, { useState } from 'react';
import Board from './components/Board';
import ScoreBoard from './components/ScoreBoard';
import Controls from './components/Controls';
import Configurator from './components/Configurator';
import GameOverModal from './components/GameOverModal';
import Modal from './components/Modal';
import HelpButton from './components/HelpButton';
import HelpContent from './components/HelpContent';
import { useGame } from './hooks/useGame';
import { useKeyboardControls } from './hooks/useKeyboardControls';
import { useTouchControls } from './hooks/useTouchControls';

function App() {
  const [showWinModal, setShowWinModal] = useState(false);
  const [hasSeenWin, setHasSeenWin] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  
  const {
    gameState,
    makeMove,
    restartGame,
    undoMove,
    changeBoardSize,
    canUndo,
  } = useGame(4);

  React.useEffect(() => {
    if (gameState.hasWon && !hasSeenWin) {
      setShowWinModal(true);
      setHasSeenWin(true);
    }
  }, [gameState.hasWon, hasSeenWin]);

  React.useEffect(() => {
    if (gameState.score === 0) {
      setHasSeenWin(false);
      setShowWinModal(false);
    }
  }, [gameState.score]);

  const handleRestart = () => {
    restartGame();
    setShowWinModal(false);
    setHasSeenWin(false);
  };

  const handleContinue = () => {
    setShowWinModal(false);
  };

  const handleSizeChange = (size: number) => {
    changeBoardSize(size);
    setShowWinModal(false);
    setHasSeenWin(false);
  };

  const handleOpenHelp = () => {
    setShowHelpModal(true);
  };

  const handleCloseHelp = () => {
    setShowHelpModal(false);
  };

  useKeyboardControls({
    onMove: makeMove,
    onRestart: handleRestart,
    onUndo: undoMove,
    disabled: showWinModal || showHelpModal,
  });

  const touchRef = useTouchControls({
    onMove: makeMove,
    disabled: showWinModal || showHelpModal,
  });

  return (
    <div 
      ref={touchRef as React.RefObject<HTMLDivElement>}
      className="min-h-screen bg-game-bg py-8 px-4"
      data-testid="app"
    >
      <div className="max-w-xl mx-auto">
        <header className="text-center mb-6">
          <h1 className="text-7xl font-bold text-text-dark mb-2">
            2048
          </h1>
          <p className="text-text-dark text-base">
            Join the tiles, get to <strong>2048!</strong>
          </p>
        </header>

        <Configurator 
          currentSize={gameState.size}
          onSizeChange={handleSizeChange}
          disabled={showWinModal}
        />

        <ScoreBoard 
          score={gameState.score}
          bestScore={gameState.bestScore}
          size={gameState.size}
        />

        <Controls 
          onRestart={handleRestart}
          onUndo={undoMove}
          canUndo={canUndo}
          disabled={showWinModal}
        />

        <div className="flex justify-center mb-6">
          <Board 
            board={gameState.board}
            size={gameState.size}
          />
        </div>

        <GameOverModal 
          isVisible={showWinModal || gameState.isGameOver}
          hasWon={gameState.hasWon}
          isGameOver={gameState.isGameOver}
          score={gameState.score}
          onRestart={handleRestart}
          onContinue={showWinModal ? handleContinue : undefined}
        />

        <Modal
          isOpen={showHelpModal}
          onClose={handleCloseHelp}
          title="How to Play"
        >
          <HelpContent />
        </Modal>

        <HelpButton onClick={handleOpenHelp} />
      </div>
    </div>
  );
}

export default App;