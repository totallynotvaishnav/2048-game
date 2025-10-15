import React from 'react';

interface ControlsProps {
  onRestart: () => void;
  onUndo: () => void;
  canUndo: boolean;
  disabled?: boolean;
}

const Controls: React.FC<ControlsProps> = ({ 
  onRestart, 
  onUndo, 
  canUndo, 
  disabled = false 
}) => {
  return (
    <div className="flex gap-3 justify-center mb-6">
      <button
        onClick={onRestart}
        disabled={disabled}
        className={`
          px-6 py-3 bg-primary-btn text-text-light rounded-md font-bold text-base
          transition-colors duration-150 shadow-button
          ${disabled 
            ? 'opacity-50 cursor-not-allowed' 
            : 'hover:bg-primary-btn-hover active:bg-primary-btn-hover'
          }
        `}
        data-testid="restart-button"
        aria-label="Start a new game (Keyboard shortcut: R)"
      >
        New Game
      </button>
      
      <button
        onClick={onUndo}
        disabled={disabled || !canUndo}
        className={`
          px-6 py-3 rounded-md font-bold text-base transition-colors duration-150 shadow-button
          ${canUndo && !disabled
            ? 'bg-primary-btn text-text-light hover:bg-primary-btn-hover active:bg-primary-btn-hover'
            : 'bg-gray-300 text-gray-400 cursor-not-allowed opacity-60'
          }
        `}
        data-testid="undo-button"
        aria-label="Undo last move (Keyboard shortcut: U)"
      >
        Undo
      </button>
    </div>
  );
};

export default React.memo(Controls);