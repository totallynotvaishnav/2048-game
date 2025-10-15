import React from 'react';

const HelpContent: React.FC = () => {
  return (
    <div className="text-text-dark space-y-6">
      <section>
        <h4 className="text-lg font-bold text-primary-btn mb-3 flex items-center gap-2">
          <span className="text-2xl" role="img" aria-label="target">
            🎯
          </span>
          Goal
        </h4>
        <p className="text-base leading-relaxed opacity-90 ml-9">
          Join the tiles and get to the <strong className="text-tile-2048">2048 tile</strong> to win! 
          You can continue playing after winning to reach even higher numbers.
        </p>
      </section>

      {/* Controls Section */}
      <section>
        <h4 className="text-lg font-bold text-primary-btn mb-3 flex items-center gap-2">
          <span className="text-2xl" role="img" aria-label="keyboard">
            ⌨️
          </span>
          Controls
        </h4>
        <div className="ml-9 space-y-3">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-btn/10 flex items-center justify-center">
              <span className="w-2 h-2 bg-primary-btn rounded-full"></span>
            </div>
            <div>
              <p className="font-semibold mb-1">Desktop</p>
              <p className="opacity-90">
                Use{' '}
                <kbd className="px-2 py-1 bg-score-bg/20 rounded text-xs font-mono mx-0.5">
                  Arrow Keys
                </kbd>{' '}
                or{' '}
                <kbd className="px-2 py-1 bg-score-bg/20 rounded text-xs font-mono mx-0.5">
                  W
                </kbd>
                <kbd className="px-2 py-1 bg-score-bg/20 rounded text-xs font-mono mx-0.5">
                  A
                </kbd>
                <kbd className="px-2 py-1 bg-score-bg/20 rounded text-xs font-mono mx-0.5">
                  S
                </kbd>
                <kbd className="px-2 py-1 bg-score-bg/20 rounded text-xs font-mono mx-0.5">
                  D
                </kbd>{' '}
                to move tiles
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-btn/10 flex items-center justify-center">
              <span className="w-2 h-2 bg-primary-btn rounded-full"></span>
            </div>
            <div>
              <p className="font-semibold mb-1">Mobile/Touch</p>
              <p className="opacity-90">Swipe in any direction to move tiles</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-btn/10 flex items-center justify-center">
              <span className="w-2 h-2 bg-primary-btn rounded-full"></span>
            </div>
            <div>
              <p className="font-semibold mb-1">Shortcuts</p>
              <div className="opacity-90 space-y-1">
                <p>
                  <kbd className="px-2 py-1 bg-score-bg/20 rounded text-xs font-mono mr-2">
                    R
                  </kbd>
                  Restart the game
                </p>
                <p>
                  <kbd className="px-2 py-1 bg-score-bg/20 rounded text-xs font-mono mr-2">
                    U
                  </kbd>
                  Undo the last move
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rules Section */}
      <section>
        <h4 className="text-lg font-bold text-primary-btn mb-3 flex items-center gap-2">
          <span className="text-2xl" role="img" aria-label="rules">
            📋
          </span>
          Rules
        </h4>
        <div className="ml-9 space-y-3">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1.5 w-2 h-2 bg-primary-btn rounded-full"></div>
            <p className="opacity-90 leading-relaxed">
              <strong>Movement:</strong> When you press a direction key, all tiles slide as far as possible 
              in that direction until they hit another tile or the edge of the grid.
            </p>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1.5 w-2 h-2 bg-primary-btn rounded-full"></div>
            <p className="opacity-90 leading-relaxed">
              <strong>Merging:</strong> When two tiles with the same number touch, they merge into one tile 
              with double the value. For example, two <strong>2</strong> tiles become a <strong>4</strong> tile.
            </p>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1.5 w-2 h-2 bg-primary-btn rounded-full"></div>
            <p className="opacity-90 leading-relaxed">
              <strong>New Tiles:</strong> After each move, a new tile (either 2 or 4) appears in a random 
              empty spot on the grid.
            </p>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1.5 w-2 h-2 bg-primary-btn rounded-full"></div>
            <p className="opacity-90 leading-relaxed">
              <strong>Game Over:</strong> The game ends when the grid is full and no more moves are possible 
              (no adjacent tiles have the same number).
            </p>
          </div>
        </div>
      </section>

      {/* Strategy Tips */}
      <section className="bg-tile-2 rounded-lg p-4">
        <h4 className="text-lg font-bold text-primary-btn mb-2 flex items-center gap-2">
          <span className="text-2xl" role="img" aria-label="lightbulb">
            💡
          </span>
          Pro Tips
        </h4>
        <ul className="ml-9 space-y-2 text-sm opacity-90">
          <li className="flex items-start gap-2">
            <span className="flex-shrink-0 mt-1">•</span>
            <span>Keep your highest-value tile in a corner and build around it</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="flex-shrink-0 mt-1">•</span>
            <span>Work on building tile combinations in a specific direction</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="flex-shrink-0 mt-1">•</span>
            <span>Try to keep the board as empty as possible for more maneuvering room</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="flex-shrink-0 mt-1">•</span>
            <span>Use the Undo feature to learn from mistakes and improve your strategy</span>
          </li>
        </ul>
      </section>

      {/* Board Sizes */}
      <section>
        <h4 className="text-lg font-bold text-primary-btn mb-3 flex items-center gap-2">
          <span className="text-2xl" role="img" aria-label="grid">
            📐
          </span>
          Board Sizes
        </h4>
        <p className="ml-9 opacity-90 leading-relaxed">
          Challenge yourself with different board sizes! Start with the classic 4×4 grid, 
          or try smaller (3×3) or larger grids (5×5, 6×6, 8×8) for a different experience. 
          Each size has its own best score tracking.
        </p>
      </section>
    </div>
  );
};

export default HelpContent;
