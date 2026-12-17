import type { Viewport } from 'next';
import '../globals.css';
import { Document } from '@/components/Document';

export const viewport: Viewport = { themeColor: '#000000', colorScheme: 'dark', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Document lang="ro">{children}</Document>;
}
