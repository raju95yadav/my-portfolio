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
  title: 'Raju Kumar | B.Tech CSE (GGV Bilaspur) • Full-Stack MERN Developer',
  description:
    'Raju Kumar is a B.Tech Computer Science student at Guru Ghasidas Vishwavidyalaya (GGV Bilaspur) and a Full-Stack MERN Developer building e-commerce, real-time WebRTC/AI, and blockchain access-control applications.',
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
    title: 'Raju Kumar | B.Tech CSE (GGV Bilaspur) • Full-Stack MERN Developer',
    description:
      'B.Tech Computer Science student and Full-Stack MERN Developer building e-commerce, real-time communication, and AI web applications.',
    type: 'website',
    images: [
      {
        url: '/images/raju-avatar.jpg',
        alt: 'Raju Kumar — Full-Stack MERN Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Raju Kumar | B.Tech CSE (GGV Bilaspur) • Full-Stack MERN Developer',
    description:
      'B.Tech Computer Science student and Full-Stack MERN Developer building e-commerce and real-time web applications.',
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
