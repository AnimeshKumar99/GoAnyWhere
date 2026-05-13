/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0a0a0f',
        surface: '#13131a',
        surface2: '#1c1c28',
        border: '#2a2a3d',
        accent: '#6c63ff',
        accent2: '#ff6584',
        accent3: '#43e97b',
        accent4: '#f7971e',
        text1: '#f0f0ff',
        text2: '#9999bb',
        text3: '#555577',
      },
      fontFamily: {
        display: ['"Clash Display"', 'sans-serif'],
        syne: ['Syne', 'sans-serif'],
        body: ['"DM Sans"', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '28px',
        '5xl': '44px',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite alternate',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'load-bar': 'loadBar 2s ease-in-out infinite alternate',
        'pop-in': 'popIn 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-in': 'slideIn 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in': 'fadeIn 0.3s ease',
      },
      keyframes: {
        float: { from: { transform: 'translateY(0px)' }, to: { transform: 'translateY(-8px)' } },
        pulseGlow: { '0%,100%': { boxShadow: '0 0 0 4px #6c63ff33' }, '50%': { boxShadow: '0 0 0 12px #6c63ff11' } },
        loadBar: { from: { width: '20%' }, to: { width: '90%' } },
        popIn: { from: { transform: 'scale(0)', opacity: '0' }, to: { transform: 'scale(1)', opacity: '1' } },
        slideIn: { from: { opacity: '0', transform: 'translateX(20px)' }, to: { opacity: '1', transform: 'translateX(0)' } },
        slideUp: { from: { transform: 'translateY(100%)' }, to: { transform: 'translateY(0)' } },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
