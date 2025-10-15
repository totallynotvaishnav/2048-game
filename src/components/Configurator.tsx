import React from 'react';

interface ConfiguratorProps {
  currentSize: number;
  onSizeChange: (size: number) => void;
  disabled?: boolean;
}

const Configurator: React.FC<ConfiguratorProps> = ({ 
  currentSize, 
  onSizeChange, 
  disabled = false 
}) => {
  const sizes = [3, 4, 5, 6, 8];

  return (
    <div className="flex flex-col items-center gap-3 mb-5">
      <label className="text-text-dark font-bold text-sm uppercase tracking-wide">
        Board Size
      </label>
      <div className="flex gap-2 flex-wrap justify-center">
        {sizes.map(size => (
          <button
            key={size}
            onClick={() => onSizeChange(size)}
            disabled={disabled}
            className={`
              px-4 py-2 rounded-md font-bold text-sm transition-colors duration-150 shadow-button min-w-[60px]
              ${currentSize === size
                ? 'bg-primary-btn text-text-light'
                : 'bg-white text-text-dark hover:bg-gray-50'
              }
              ${disabled 
                ? 'opacity-50 cursor-not-allowed' 
                : ''
              }
            `}
            data-testid={`size-button-${size}`}
            aria-label={`Select ${size}x${size} board size`}
            aria-pressed={currentSize === size}
          >
            {size}×{size}
          </button>
        ))}
      </div>
    </div>
  );
};

export default React.memo(Configurator);