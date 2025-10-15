import React from 'react';
import { Tile as TileType, getTileColor, getTileTextColor } from '../utils/gameUtils';

interface TileProps {
  tile: TileType;
  size: number;
}

const Tile: React.FC<TileProps> = ({ tile, size }) => {
  const getTileSize = (gridSize: number) => {
    if (gridSize <= 4) return 106.25;
    if (gridSize === 5) return 85;
    if (gridSize === 6) return 70;
    return 56;
  };
  
  const tileSize = getTileSize(size);
  const gap = 15;
  
  const getFontSize = () => {
    if (size >= 8) {
      return tile.value >= 1024 ? 'text-xl' : tile.value >= 128 ? 'text-2xl' : 'text-3xl';
    } else if (size >= 6) {
      return tile.value >= 1024 ? 'text-2xl' : tile.value >= 128 ? 'text-3xl' : 'text-4xl';
    } else {
      return tile.value >= 1024 
        ? 'text-3xl' 
        : tile.value >= 128 
        ? 'text-4xl' 
        : tile.value >= 16
        ? 'text-5xl'
        : 'text-6xl';
    }
  };
  
  const fontSize = getFontSize();
  
  const tileClasses = [
    'absolute',
    'flex',
    'items-center',
    'justify-center',
    'rounded-md',
    'font-bold',
    'transition-all',
    'duration-100',
    'ease-linear',
    'shadow-tile',
    `bg-${getTileColor(tile.value)}`,
    getTileTextColor(tile.value),
    fontSize,
    tile.isNew ? 'animate-tile-appear' : '',
    tile.isMerged ? 'animate-tile-merge' : '',
  ].filter(Boolean).join(' ');

  const style = {
    width: `${tileSize}px`,
    height: `${tileSize}px`,
    left: `${tile.col * (tileSize + gap)}px`,
    top: `${tile.row * (tileSize + gap)}px`,
  };

  return (
    <div 
      className={tileClasses}
      style={style}
      data-testid={`tile-${tile.value}-${tile.row}-${tile.col}`}
      role="gridcell"
      aria-label={`Tile with value ${tile.value}`}
    >
      {tile.value}
    </div>
  );
};

export default React.memo(Tile);