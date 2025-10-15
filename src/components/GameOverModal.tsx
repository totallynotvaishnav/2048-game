import React from 'react';

interface GameOverModalProps {
  isVisible: boolean;
  hasWon: boolean;
  isGameOver: boolean;
  score: number;
  onRestart: () => void;
  onContinue?: () => void;
}

const GameOverModal: React.FC<GameOverModalProps> = ({ 
  isVisible, 
  hasWon, 
  isGameOver, 
  score,
  onRestart,
  onContinue 
}) => {
  if (!isVisible) return null;

  const isWinModal = hasWon && !isGameOver;
  const title = isWinModal ? 'You Win!' : 'Game Over!';
  const message = isWinModal 
    ? 'Congratulations! You reached 2048!' 
    : 'No more moves available.';

  return (
    <div 
      className="fixed inset-0 bg-white bg-opacity-80 flex items-center justify-center z-50 p-4"
      data-testid="game-over-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="bg-game-bg rounded-lg p-8 max-w-md w-full mx-4 text-center shadow-2xl animate-tile-appear">
        <h2 id="modal-title" className="text-5xl font-bold text-text-dark mb-4">
          {title}
        </h2>
        
        <p className="text-text-dark text-lg mb-4 opacity-80">
          {message}
        </p>
        
        <div className="text-xl font-bold text-text-dark mb-8">
          Score: <span className="text-2xl">{score.toLocaleString()}</span>
        </div>
        
        <div className="flex gap-3 justify-center flex-wrap">
          <button
            onClick={onRestart}
            className="px-8 py-3 bg-primary-btn text-text-light rounded-md font-bold text-base
                     hover:bg-primary-btn-hover transition-colors duration-150 shadow-button"
            data-testid="modal-restart-button"
            aria-label="Start a new game"
          >
            Try Again
          </button>
          
          {isWinModal && onContinue && (
            <button
              onClick={onContinue}
              className="px-8 py-3 bg-primary-btn text-text-light rounded-md font-bold text-base
                       hover:bg-primary-btn-hover transition-colors duration-150 shadow-button"
              data-testid="modal-continue-button"
              aria-label="Continue playing"
            >
              Keep Going
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default React.memo(GameOverModal);