import './globals.css';
import ClientShell from '../components/ClientShell';

export const metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: 'Zenerix Media — Video Production Agency | We Cut. You Captivate.',
  description:
    'Zenerix Media is a premium video editing and production agency crafting high-retention short-form reels, persuasive commercial ads, corporate brand films, and kinetic motion graphics.',
  keywords: [
    'video editing agency',
    'video production',
    'short-form reels',
    'commercial ads',
    'podcast editing',
    'motion graphics',
    'DaVinci Resolve',
    'Premiere Pro',
    'Zenerix Media',
  ],
  authors: [{ name: 'Zenerix Media' }],
  robots: 'index, follow',
  icons: {
    icon: '/brand/logo-mark.png',
  },
  openGraph: {
    type: 'website',
    title: 'Zenerix Media — We Cut. You Captivate.',
    description:
      'Premium video editing agency for brands and creators who want every second to count. Send footage, get back a polished edit on time.',
    images: ['/brand/hero-poster.webp'],
    siteName: 'Zenerix Media',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zenerix Media — We Cut. You Captivate.',
    description: 'Video editing for brands and creators who want every second to count.',
    images: ['/brand/hero-poster.webp'],
  },
};

export const viewport = {
  themeColor: '#06D6A0',
  colorScheme: 'dark',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
