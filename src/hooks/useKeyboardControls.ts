import { useEffect } from 'react';
import { Direction } from '../utils/gameUtils';

interface UseKeyboardControlsProps {
    onMove: (direction: Direction) => void;
    onRestart: () => void;
    onUndo: () => void;
    disabled?: boolean;
}

export const useKeyboardControls = ({
    onMove,
    onRestart,
    onUndo,
    disabled = false,
}: UseKeyboardControlsProps) => {
    useEffect(() => {
        if (disabled) return;

        const handleKeyPress = (event: KeyboardEvent) => {
            // Prevent default behavior for arrow keys and game keys
            if (
                ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyR', 'KeyU'].includes(
                    event.code
                )
            ) {
                event.preventDefault();
            }

            switch (event.code) {
                case 'ArrowUp':
                case 'KeyW':
                    onMove('up');
                    break;
                case 'ArrowDown':
                case 'KeyS':
                    onMove('down');
                    break;
                case 'ArrowLeft':
                case 'KeyA':
                    onMove('left');
                    break;
                case 'ArrowRight':
                case 'KeyD':
                    onMove('right');
                    break;
                case 'KeyR':
                    onRestart();
                    break;
                case 'KeyU':
                    onUndo();
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => {
            window.removeEventListener('keydown', handleKeyPress);
        };
    }, [onMove, onRestart, onUndo, disabled]);
};
