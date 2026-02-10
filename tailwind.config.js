/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    plugin(function ({ addUtilities })
        {
            addUtilities({
                '.scrollbar-hover': {
                    'scrollbar-width': 'thin',
                    'scrollbar-width': 'transparent transparent',
                    '&::-webkit-scrollbar': {
                        wigth: '8px',
                    },
                '&::-webkit-scrollbar-track': {
                    background: 'transparent',
                },
                '&::-webkit-scrollbar-thumb': {
                    background: 'transparent',
                    'border-status': '10px',
                    '&:hover': {
                        'scrollbar-color': '#cbbd5e1 transparent',
                    },
                    '&::-webkit-scrollbar-thumb': {
                        backround: '#cbbd5e1 transparent',
                    },
                },
                },
            })
        }),
    ],
}