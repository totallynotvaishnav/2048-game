import React from 'react';

const Instructions: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto mt-6 p-5 text-center">
      <p className="text-text-dark text-sm leading-relaxed opacity-80">
        <strong className="font-bold">How to play:</strong> Use your <strong>arrow keys</strong> or <strong>swipe</strong> to move tiles. 
        Tiles with the same number <strong>merge into one</strong> when they touch. 
        Add them up to reach <strong>2048!</strong>
      </p>
      
      <div className="mt-4 flex gap-4 justify-center text-xs text-text-dark opacity-70">
        <span><kbd className="px-2 py-1 bg-gray-100 rounded font-mono">R</kbd> Restart</span>
        <span><kbd className="px-2 py-1 bg-gray-100 rounded font-mono">U</kbd> Undo</span>
      </div>
    </div>
  );
};

export default React.memo(Instructions);