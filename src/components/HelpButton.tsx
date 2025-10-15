import React from 'react';

interface HelpButtonProps {
  onClick: () => void;
}

const HelpButton: React.FC<HelpButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 w-14 h-14 bg-primary-btn text-text-light rounded-full shadow-lg hover:bg-primary-btn-hover hover:shadow-xl transition-all duration-200 transform hover:scale-110 active:scale-95 flex items-center justify-center z-40 group"
      aria-label="Open help and instructions"
      title="How to Play"
    >
      <span className="text-2xl font-bold group-hover:animate-pop" aria-hidden="true">
        ?
      </span>
    </button>
  );
};

export default HelpButton;
