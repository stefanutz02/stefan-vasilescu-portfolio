'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/*
  Motion strategy, in one place:
  - entrance: the name rises letter by letter out of its line masks, the light field
    condenses, the glass nav materialises, the rest settles in (about 2s, once).
  - scroll: Lenis inertia; headings rise line by line; the about statement lights up
    word by word as you read it; project frames open from an inset and their image drifts.
  - pointer: magnetic buttons, a glass "View" tag over project media, the light leans.
  - reduced motion: no smoothing, no scrubs, everything simply present.
*/
export function useSiteMotion(root: React.RefObject<HTMLElement | null>, heroProgress: React.MutableRefObject<number>) {
  useGSAP(
    () => {
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      let lenis: Lenis | null = null;
      let tick: ((time: number) => void) | null = null;

      if (!reduce) {
        lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
        (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
        lenis.on('scroll', ScrollTrigger.update);
        tick = (time: number) => lenis!.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
      }

      const mm = gsap.matchMedia();

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          fine: '(pointer: fine)',
        },
        (ctx) => {
          const { motion, fine } = ctx.conditions as { motion: boolean; fine: boolean };
          if (!motion) return;

          /* ---------------- entrance ---------------- */
          const intro = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 });
          intro
            .fromTo('[data-hero-field]', { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 2.8, ease: 'power2.out' }, 0)
            .to('.hero__title .l1 .char', { y: 0, duration: 1.5, stagger: 0.04 }, 0.2)
            .to('.hero__title .l2 .char', { y: 0, duration: 1.5, stagger: 0.035 }, 0.34)
            .fromTo('.nav__bar', { opacity: 0, y: -14, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 1.3, clearProps: 'transform' }, 0.85)
            .fromTo('[data-hero-in]', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.3, stagger: 0.07 }, 0.95);

          /* ---------------- hero on scroll ---------------- */
          ScrollTrigger.create({
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            onUpdate: (self) => {
              heroProgress.current = self.progress;
            },
          });
          gsap.to('.hero__inner', {
            yPercent: -10,
            opacity: 0.15,
            ease: 'none',
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
          });

          /* ---------------- headings: line by line ---------------- */
          gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
            SplitText.create(el, {
              type: 'lines',
              mask: 'lines',
              linesClass: 'split-line',
              autoSplit: true,
              onSplit(self) {
                return gsap.from(self.lines, {
                  yPercent: 110,
                  duration: 1.4,
                  ease: 'expo.out',
                  stagger: 0.1,
                  scrollTrigger: { trigger: el, start: 'top 86%', once: true },
                });
              },
            });
          });

          /* ---------------- single reveals ---------------- */
          gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
            gsap.from(el, {
              autoAlpha: 0,
              y: 24,
              duration: 1.3,
              ease: 'expo.out',
              scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            });
          });

          /* ---------------- grouped, staggered reveals ---------------- */
          gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
            gsap.from(group.querySelectorAll('[data-stagger-item]'), {
              autoAlpha: 0,
              y: 28,
              duration: 1.3,
              ease: 'expo.out',
              stagger: 0.075,
              scrollTrigger: { trigger: group, start: 'top 86%', once: true },
            });
          });

          /* ---------------- statement: read-along highlight ---------------- */
          const words = gsap.utils.toArray<HTMLElement>('[data-words] .word');
          if (words.length) {
            gsap.to(words, {
              color: '#f5f5f7',
              ease: 'none',
              stagger: 0.12,
              scrollTrigger: { trigger: '[data-words]', start: 'top 80%', end: 'bottom 62%', scrub: 0.5 },
            });
          }

          gsap.fromTo(
            '[data-portrait] img',
            { yPercent: -5 },
            { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '[data-portrait]', start: 'top bottom', end: 'bottom top', scrub: true } }
          );

          /* ---------------- project frames ---------------- */
          gsap.utils.toArray<HTMLElement>('[data-media]').forEach((media) => {
            const r = getComputedStyle(media).borderTopLeftRadius || '24px';
            gsap.fromTo(
              media,
              { clipPath: `inset(9% 7% 9% 7% round ${r})` },
              {
                clipPath: `inset(0% 0% 0% 0% round ${r})`,
                ease: 'none',
                scrollTrigger: { trigger: media, start: 'top 96%', end: 'top 40%', scrub: 0.8 },
              }
            );
            const img = media.querySelector('[data-parallax]');
            if (img) {
              gsap.fromTo(
                img,
                { yPercent: -4, scale: 1.1 },
                { yPercent: 4, scale: 1, ease: 'none', scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: true } }
              );
            }
          });

          /* ---------------- contact light rises ---------------- */
          gsap.fromTo(
            '[data-contact-glow]',
            { scale: 0.6, opacity: 0.2 },
            { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'center center', scrub: true } }
          );

          /* ---------------- cursor tag over project media ---------------- */
          if (fine) {
            const tag = document.querySelector<HTMLElement>('[data-cursor-tag]');
            if (tag) {
              const xTo = gsap.quickTo(tag, 'x', { duration: 0.55, ease: 'power3' });
              const yTo = gsap.quickTo(tag, 'y', { duration: 0.55, ease: 'power3' });
              const onMove = (e: PointerEvent) => {
                xTo(e.clientX);
                yTo(e.clientY);
              };
              window.addEventListener('pointermove', onMove, { passive: true });
              const enter = () => gsap.to(tag, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.6)', overwrite: 'auto' });
              const leave = () => gsap.to(tag, { opacity: 0, scale: 0.4, duration: 0.4, ease: 'power3.out', overwrite: 'auto' });
              const medias = gsap.utils.toArray<HTMLElement>('[data-media]');
              medias.forEach((m) => {
                m.addEventListener('pointerenter', enter);
                m.addEventListener('pointerleave', leave);
              });
              return () => {
                window.removeEventListener('pointermove', onMove);
                medias.forEach((m) => {
                  m.removeEventListener('pointerenter', enter);
                  m.removeEventListener('pointerleave', leave);
                });
              };
            }
          }
        }
      );

      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => {
        if (tick) gsap.ticker.remove(tick);
        lenis?.destroy();
        delete (window as unknown as { __lenis?: Lenis }).__lenis;
      };
    },
    { scope: root }
  );
}
