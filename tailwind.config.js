/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./src/**/*.{js,jsx,ts,tsx}'],
    safelist: [
        'bg-tile-2',
        'bg-tile-4',
        'bg-tile-8',
        'bg-tile-16',
        'bg-tile-32',
        'bg-tile-64',
        'bg-tile-128',
        'bg-tile-256',
        'bg-tile-512',
        'bg-tile-1024',
        'bg-tile-2048',
        'bg-tile-super',
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Clear Sans', 'Helvetica Neue', 'Arial', 'sans-serif'],
            },
            colors: {
                // Background colors
                'game-bg': '#faf8ef',
                'grid-bg': '#bbada0',
                'empty-cell': 'rgba(238, 228, 218, 0.35)',

                // Tile colors for different values
                'tile-2': '#eee4da',
                'tile-4': '#ede0c8',
                'tile-8': '#f2b179',
                'tile-16': '#f59563',
                'tile-32': '#f67c5f',
                'tile-64': '#f65e3b',
                'tile-128': '#edcf72',
                'tile-256': '#edcc61',
                'tile-512': '#edc850',
                'tile-1024': '#edc53f',
                'tile-2048': '#edc22e',
                'tile-super': '#3c3a32',

                // UI accent colors
                'primary-btn': '#8f7a66',
                'primary-btn-hover': '#9f8a76',
                'score-bg': '#bbada0',
                'text-dark': '#776e65',
                'text-light': '#f9f6f2',
            },
            boxShadow: {
                tile: '0 2px 4px rgba(0, 0, 0, 0.12)',
                board: '0 0 0 10px #bbada0',
                card: '0 2px 8px rgba(0, 0, 0, 0.1)',
                button: '0 2px 4px rgba(0, 0, 0, 0.15)',
            },
            keyframes: {
                'tile-appear': {
                    '0%': { transform: 'scale(0)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
                'tile-merge': {
                    '0%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.2)' },
                    '100%': { transform: 'scale(1)' },
                },
                'slide-up': {
                    '0%': { transform: 'translateY(10px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                pop: {
                    '0%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.05)' },
                    '100%': { transform: 'scale(1)' },
                },
                'modal-fade-in': {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                'modal-fade-out': {
                    '0%': { opacity: '1' },
                    '100%': { opacity: '0' },
                },
                'modal-scale-in': {
                    '0%': { transform: 'scale(0.95)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
                'modal-scale-out': {
                    '0%': { transform: 'scale(1)', opacity: '1' },
                    '100%': { transform: 'scale(0.95)', opacity: '0' },
                },
                'slide-up-mobile': {
                    '0%': { transform: 'translateY(100%)' },
                    '100%': { transform: 'translateY(0)' },
                },
            },
            animation: {
                'tile-appear': 'tile-appear 0.2s ease-out',
                'tile-merge': 'tile-merge 0.15s ease-in-out',
                'slide-up': 'slide-up 0.3s ease-out',
                pop: 'pop 0.3s ease-out',
                'modal-fade-in': 'modal-fade-in 0.2s ease-out',
                'modal-fade-out': 'modal-fade-out 0.2s ease-in',
                'modal-scale-in': 'modal-scale-in 0.3s ease-out',
                'modal-scale-out': 'modal-scale-out 0.2s ease-in',
                'slide-up-mobile': 'slide-up-mobile 0.3s ease-out',
            },
            transitionProperty: {
                'transform-opacity': 'transform, opacity',
            },
        },
    },
    plugins: [],
};
