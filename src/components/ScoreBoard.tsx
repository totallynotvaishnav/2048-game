import React from 'react';

interface ScoreBoardProps {
  score: number;
  bestScore: number;
  size: number;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ score, bestScore, size }) => {
  return (
    <div className="flex gap-4 justify-center mb-6">
      <div className="bg-score-bg rounded-md px-6 py-3 min-w-[90px] text-center shadow-card">
        <div className="text-text-light text-[13px] font-bold uppercase tracking-wider opacity-90">
          Score
        </div>
        <div 
          className="text-white text-2xl font-bold mt-1"
          data-testid="current-score"
        >
          {score.toLocaleString()}
        </div>
      </div>
      
      <div className="bg-score-bg rounded-md px-6 py-3 min-w-[90px] text-center shadow-card">
        <div className="text-text-light text-[13px] font-bold uppercase tracking-wider opacity-90">
          Best
        </div>
        <div 
          className="text-white text-2xl font-bold mt-1"
          data-testid="best-score"
        >
          {bestScore.toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default React.memo(ScoreBoard);