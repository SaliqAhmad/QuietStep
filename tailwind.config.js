/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./app/**/*.{js,jsx,ts,tsx}",
        "./src/**/*.{js,jsx,ts,tsx}",
    ],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                background: '#FAFBFC',
                surface: '#FFFFFF',
                primary: '#7C9A92',
                secondary: '#B8C9C3',
                accent: '#6B8F85',
                text: '#3A4A45',
                muted: '#8B9A95',
                success: '#A8C5B5',
                warning: '#E8D5B5',
                border: '#E5EBE8',
            },
            fontFamily: {
                sans: ['System'],
            },
        },
    },
    plugins: [],
};
