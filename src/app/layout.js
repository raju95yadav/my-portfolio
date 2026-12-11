import { Inter, Space_Grotesk, JetBrains_Mono, Anton } from 'next/font/google';
import StyledComponentsRegistry from '@/lib/registry';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';
import GlobalStyles from '@/styles/GlobalStyles';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const anton = Anton({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-anton',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Raju Kumar — Full-Stack MERN & Real-Time Systems Developer',
  description:
    'Raju Kumar — Full-Stack MERN & Real-Time Systems Developer engineering fault-tolerant e-commerce, WebRTC/Socket.io communication platforms, and Hyperledger Fabric access-control systems.',
  keywords: [
    'Raju Kumar',
    'Full-Stack Developer',
    'MERN Developer',
    'React',
    'Next.js',
    'Node.js',
    'Express',
    'MongoDB',
    'Socket.io',
    'WebRTC',
    'JavaScript',
    'B.Tech CSE',
    'GGV Bilaspur',
    'NIT Jamshedpur',
  ],
  authors: [{ name: 'Raju Kumar' }],
  creator: 'Raju Kumar',
  openGraph: {
    title: 'Raju Kumar — Full-Stack MERN & Real-Time Systems Developer',
    description:
      'Engineering fault-tolerant MERN applications, real-time WebRTC/Socket.io systems, and AI-powered web products built for production.',
    type: 'website',
    images: [
      {
        url: '/images/raju-avatar.jpg',
        alt: 'Raju Kumar — Full-Stack MERN & Real-Time Systems Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Raju Kumar — Full-Stack MERN & Real-Time Systems Developer',
    description:
      'Engineering fault-tolerant MERN applications, real-time WebRTC/Socket.io systems, and AI-powered web products built for production.',
    images: ['/images/raju-avatar.jpg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${anton.variable}`}
    >
      <body>
        <StyledComponentsRegistry>
          <ThemeProvider>
            <LanguageProvider>
              <GlobalStyles />
              {children}
            </LanguageProvider>
          </ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
