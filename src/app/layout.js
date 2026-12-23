import { Playfair_Display, Mona_Sans } from 'next/font/google';
import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import FloatingChat from './components/FloatingChat';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const monaSans = Mona_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-mona-sans',
  display: 'swap',
});

export const metadata = {
  title: 'Apni Bagiya | Organic Vermicompost',
  description:
    '100% natural, chemical-free vermicompost crafted for home gardens, balconies, plant nurseries, and farms across India.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${monaSans.variable}`}>
      <body>
        <Header />
        {children}
        <Footer />
        <FloatingWhatsApp />
        <FloatingChat />
      </body>
    </html>
  );
}
