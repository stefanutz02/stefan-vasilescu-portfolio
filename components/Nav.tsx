'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Dict, Lang } from '@/lib/content';
import { Magnetic } from './Magnetic';
import { scrollToHash } from './scroll';

const SECTIONS = ['work', 'lab', 'stack', 'experience'] as const;

export function Nav({ t, lang }: { t: Dict; lang: Lang }) {
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const linksRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const otherHref = lang === 'en' ? '/ro/' : '/';
  const home = lang === 'en' ? '/' : '/ro/';

  /* which section is under the nav */
  useEffect(() => {
    const ids = [...SECTIONS, 'contact'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      const y = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) current = el.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  /* slide the glass pill under the active link */
  useLayoutEffect(() => {
    const wrap = linksRef.current;
    const pill = pillRef.current;
    if (!wrap || !pill) return;
    const link = active ? wrap.querySelector<HTMLElement>(`[data-id="${active}"]`) : null;
    if (!link) {
      pill.style.opacity = '0';
      return;
    }
    pill.style.opacity = '1';
    pill.style.width = `${link.offsetWidth}px`;
    pill.style.transform = `translateX(${link.offsetLeft}px)`;
  }, [active]);

  /* sheet: lock scroll, close on Escape, return focus */
  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = useCallback((e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => scrollToHash(hash));
  }, []);

  const label = (id: (typeof SECTIONS)[number]) => t.nav[id];

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <nav className="nav__bar glass" aria-label="Primary">
            <a className="nav__brand" href={home} onClick={(e) => go(e, '#top')} aria-label={t.nav.home}>
              <img className="nav__mark" src="/icon.svg" alt="" width={30} height={30} aria-hidden="true" />
              <span>Stefan Vasilescu</span>
            </a>

            <div className="nav__links" ref={linksRef}>
              <span className="nav__pill" ref={pillRef} aria-hidden="true" />
              {SECTIONS.map((id) => (
                <a
                  key={id}
                  data-id={id}
                  className="nav__link"
                  href={`#${id}`}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={(e) => go(e, `#${id}`)}
                >
                  {label(id)}
                </a>
              ))}
            </div>

            <div className="nav__end">
              <a className="nav__lang" href={otherHref} hrefLang={lang === 'en' ? 'ro' : 'en'} aria-label={t.nav.other}>
                {t.nav.otherShort}
              </a>
              <Magnetic strength={0.22}>
                <a className="btn btn--solid nav__cta" href="#contact" onClick={(e) => go(e, '#contact')}>
                  {t.nav.contact}
                </a>
              </Magnetic>
              <button
                ref={menuBtn}
                className="nav__menu"
                type="button"
                aria-expanded={open}
                aria-controls="sheet"
                onClick={() => setOpen((o) => !o)}
              >
                <span>{open ? t.nav.close : t.nav.menu}</span>
                <span className="nav__burger" aria-hidden="true" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div id="sheet" className="sheet" data-open={open} aria-hidden={!open} inert={!open}>
        <ul className="sheet__links">
          {[...SECTIONS, 'contact' as const].map((id, i) => (
            <li key={id}>
              <a href={`#${id}`} onClick={(e) => go(e, `#${id}`)}>
                {id === 'contact' ? t.nav.contact : label(id)}
                <span>0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="sheet__foot">
          <a className="ulink muted" href={otherHref} hrefLang={lang === 'en' ? 'ro' : 'en'}>
            {t.nav.other}
          </a>
          <span className="label">Piatra Neamț</span>
        </div>
      </div>
    </>
  );
}
