import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Pretendard Variable', 'Pretendard', 'Apple SD Gothic Neo', 'Malgun Gothic', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      colors: {
        /** 주조색: 따뜻하고 편안한 세이지 그린 (버튼·강조·아이콘) */
        sage: {
          50: '#f5f8f3',
          100: '#e8f0e4',
          200: '#d3e2cb',
          300: '#b3cda7',
          400: '#8db17d',
          500: '#6a9459',
          600: '#517847',
          700: '#3f5f38',
          800: '#344c2f',
          900: '#2c4028',
        },
        /** 배경: 웜 화이트·크림 */
        cream: {
          50: '#fdfcf8',
          100: '#faf7ef',
          200: '#f3ecdd',
        },
        /** 본문: 차콜 계열 그레이 */
        ink: {
          500: '#6b746c',
          700: '#4a524b',
          900: '#2a302b',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgb(42 48 43 / 0.04), 0 4px 14px rgb(42 48 43 / 0.06)',
      },
    },
  },
  plugins: [],
};

export default config;
