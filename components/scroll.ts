type LenisLike = { scrollTo(target: string | number | HTMLElement, opts?: Record<string, unknown>): void };

/* Scroll to an in-page anchor through Lenis when it runs, natively otherwise.
   Moves focus to the target so keyboard and screen reader users land there too. */
export function scrollToHash(hash: string) {
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (hash === '#top') {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', location.pathname);
    return;
  }
  const el = document.querySelector<HTMLElement>(hash);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.5, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
  else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  history.replaceState(null, '', hash);
  el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}
