import type { Metadata } from 'next';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/figtree';
import '@fontsource/gloock';
import '@fontsource-variable/manrope';
import './globals.css';
import './variants.css';
import './craft.css';

export const metadata: Metadata = {
  title: { default: 'Quintessential Wellness | Local Design Review', template: '%s | Quintessential Wellness' },
  description: 'Three new website design directions for Quintessential Wellness, an independent wellness collective at 2287 King Street in St. Catharines, Ontario.',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-CA" data-scroll-behavior="smooth"><body><a className="skip-link" href="#main">Skip to content</a>{children}</body></html>;
}
