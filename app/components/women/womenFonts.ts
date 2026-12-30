import localFont from 'next/font/local';
import { display } from './displayFont';

const text = localFont({
  src: [
    { path: './fonts/epilogue-400.woff2', weight: '400' },
    { path: './fonts/epilogue-700.woff2', weight: '700' },
  ],
  variable: '--epilogue',
});

const hand = localFont({ src: './fonts/rock-salt-400.woff2', weight: '400', variable: '--rock' });

/** Class names that switch on the three typefaces of the women's pages. */
export const WOMEN_FONTS = `${display.variable} ${text.variable} ${hand.variable}`;
