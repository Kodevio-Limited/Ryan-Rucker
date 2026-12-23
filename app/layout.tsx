import type { Metadata } from 'next';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/playfair-display/500.css';
import '@fontsource/playfair-display/600.css';
import '@fontsource/playfair-display/700.css';
import './styles.css';
import { Header, Footer } from '@/components/navigation';
export const metadata: Metadata = {
  title: { default: 'Ryan Rucker | Entrepreneur & Advocate', template: '%s | Ryan Rucker' },
  description: 'Explore Ryan Rucker’s work in entrepreneurship, innovation, social impact, and human potential.',
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><Header/><main>{children}</main><Footer/></body></html>;
}
