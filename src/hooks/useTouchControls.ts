import { useEffect, useRef } from 'react';
import { Direction } from '../utils/gameUtils';

interface UseTouchControlsProps {
    onMove: (direction: Direction) => void;
    disabled?: boolean;
}

export const useTouchControls = ({ onMove, disabled = false }: UseTouchControlsProps) => {
    const touchStartRef = useRef<{ x: number; y: number } | null>(null);
    const elementRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (disabled) return;

        const handleTouchStart = (event: TouchEvent) => {
            event.preventDefault();
            const touch = event.touches[0];
            touchStartRef.current = { x: touch.clientX, y: touch.clientY };
        };

        const handleTouchEnd = (event: TouchEvent) => {
            event.preventDefault();
            if (!touchStartRef.current) return;

            const touch = event.changedTouches[0];
            const deltaX = touch.clientX - touchStartRef.current.x;
            const deltaY = touch.clientY - touchStartRef.current.y;

            const minDistance = 30; // Minimum distance for a swipe
            const absDeltaX = Math.abs(deltaX);
            const absDeltaY = Math.abs(deltaY);

            if (absDeltaX < minDistance && absDeltaY < minDistance) {
                touchStartRef.current = null;
                return;
            }

            // Determine swipe direction
            if (absDeltaX > absDeltaY) {
                // Horizontal swipe
                if (deltaX > 0) {
                    onMove('right');
                } else {
                    onMove('left');
                }
            } else {
                // Vertical swipe
                if (deltaY > 0) {
                    onMove('down');
                } else {
                    onMove('up');
                }
            }

            touchStartRef.current = null;
        };

        const element = elementRef.current || document.body;
        element.addEventListener('touchstart', handleTouchStart, { passive: false });
        element.addEventListener('touchend', handleTouchEnd, { passive: false });

        return () => {
            element.removeEventListener('touchstart', handleTouchStart);
            element.removeEventListener('touchend', handleTouchEnd);
        };
    }, [onMove, disabled]);

    return elementRef;
};
