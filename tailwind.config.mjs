/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        sage: '#355E48',
        pink: '#DFA2AE',
        pinkLight: '#E8B8BE',
        beige: '#F7F0E9',
        cream: '#FAF8F4',
        // トップページの色（2026/12 オフホワイト＋水色に変更）
        bl: {
          cream: '#FDFBF8',
          cream2: '#F6F3EE',
          card: '#FFFFFF',
          orange: '#F9933C',
          coral: '#E5582B',
          apricot: '#F9933C',
          blue: '#2F6F94',
          aqua: '#9EC9DE',
          aquaSoft: '#D3E7F0',
          navy: '#1E3F55',
          ink: '#22201E',
          body: '#4D4640',
          sub: '#6B625A',
          faint: '#9A8F84',
          line: '#E8E3DC',
          line2: '#DED8CF',
        },
      },
      fontFamily: {
        mincho: ['"Shippori Mincho"', 'serif'],
        garamond: ['"Cormorant Garamond"', 'serif'],
        notojp: ['"Noto Sans JP"', '"Yu Gothic"', 'sans-serif'],
        sans: [
          '"Hiragino Sans"',
          '"Hiragino Kaku Gothic ProN"',
          '"Noto Sans JP"',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
