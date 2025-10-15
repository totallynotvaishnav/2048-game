import React from 'react';
import Grid from './Grid';
import Tile from './Tile';
import { Tile as TileType } from '../utils/gameUtils';

interface BoardProps {
  board: (TileType | null)[][];
  size: number;
}

const Board: React.FC<BoardProps> = ({ board, size }) => {
  const tiles = board.flat().filter((tile): tile is TileType => tile !== null);
  
  const getTileSize = (gridSize: number) => {
    if (gridSize <= 4) return 106.25;
    if (gridSize === 5) return 85;
    if (gridSize === 6) return 70;
    return 56;
  };
  
  const tileSize = getTileSize(size);
  const gap = 15;
  const padding = 15;
  const gridSize = size * tileSize + (size - 1) * gap + padding * 2;

  return (
    <div 
      className="relative mx-auto select-none rounded-md bg-grid-bg shadow-board p-[15px]"
      style={{
        width: `${gridSize}px`,
        height: `${gridSize}px`,
      }}
      data-testid="game-board"
      role="grid"
      aria-label={`${size}x${size} game board`}
    >
      <Grid size={size} />
      
      <div className="absolute inset-[15px]">
        {tiles.map((tile) => (
          <Tile 
            key={tile.id} 
            tile={tile} 
            size={size}
          />
        ))}
      </div>
    </div>
  );
};

export default React.memo(Board);