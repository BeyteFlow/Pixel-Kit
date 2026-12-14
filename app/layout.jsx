import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import Nav from '@/components/Nav';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans', display: 'swap' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' });

export const metadata = {
  metadataBase: new URL('https://github.com/BeyteFlow/Pixel-Kit'),
  title: {
    default: 'Pixel Kit — Animated React Components',
    template: '%s — Pixel Kit',
  },
  description:
    'Pixel Kit is an open source kit of 221 animated React components and backgrounds. Tune every one in the browser, then copy the source into your project.',
  openGraph: {
    title: 'Pixel Kit — Animated React Components',
    description:
      '221 animated React components and backgrounds. Tune them live, copy the source, ship them.',
    type: 'website',
  },
  icons: { icon: '/mark.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${geist.variable} ${geistMono.variable}`}>
      <body>
        <Script id="theme-boot" strategy="beforeInteractive">
          {`try{if(localStorage.getItem('pk-theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}`}
        </Script>
        <Nav />
        {children}
      </body>
    </html>
  );
}
