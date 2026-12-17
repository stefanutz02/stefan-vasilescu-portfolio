import { Geist, Geist_Mono } from 'next/font/google';
import type { Lang } from '@/lib/content';
import { REL_ME } from '@/lib/seo';

const sans = Geist({ subsets: ['latin', 'latin-ext'], variable: '--font-sans', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin', 'latin-ext'], variable: '--font-mono', display: 'swap', weight: ['400', '500'] });

/* Shared <html> shell for both language root layouts. The `js` class lets CSS hide
   pre-animation states only when scripts actually run, so nothing stays invisible without JS. */
export function Document({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('rm');`,
          }}
        />
        {REL_ME.map((href) => (
          <link key={href} rel="me" href={href} />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
