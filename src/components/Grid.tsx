import React from 'react';

interface GridProps {
  size: number;
}

const Grid: React.FC<GridProps> = ({ size }) => {
  const getTileSize = (gridSize: number) => {
    if (gridSize <= 4) return 106.25;
    if (gridSize === 5) return 85;
    if (gridSize === 6) return 70;
    return 56;
  };
  
  const tileSize = getTileSize(size);
  const gap = 15;
  const cellSize = tileSize + gap;

  const cells = [];
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      cells.push(
        <div
          key={`${row}-${col}`}
          className="bg-empty-cell rounded-md"
          style={{
            width: `${tileSize}px`,
            height: `${tileSize}px`,
            position: 'absolute',
            left: `${col * cellSize}px`,
            top: `${row * cellSize}px`,
          }}
          data-testid={`empty-cell-${row}-${col}`}
          role="gridcell"
          aria-label={`Empty cell at row ${row + 1}, column ${col + 1}`}
        />
      );
    }
  }

  return (
    <div 
      className="relative w-full h-full"
      data-testid="game-grid"
    >
      {cells}
    </div>
  );
};

export default React.memo(Grid);