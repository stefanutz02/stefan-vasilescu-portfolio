'use client';

import { useRef } from 'react';
import { capabilities, dict, EMAIL, experience, lab, projects, socials, type Lang } from '@/lib/content';
import { Nav } from './Nav';
import { LightField } from './LightField';
import { Magnetic } from './Magnetic';
import { Clock } from './Clock';
import { ArrowDown, ArrowNE } from './Icons';
import { ContactForm } from './ContactForm';
import { useSiteMotion } from './useSiteMotion';
import { scrollToHash } from './scroll';

const pad = (n: number) => String(n).padStart(2, '0');

function Chars({ text }: { text: string }) {
  return (
    <>
      {[...text].map((c, i) => (
        <span className="char" key={i}>
          {c}
        </span>
      ))}
    </>
  );
}

export function Site({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const root = useRef<HTMLDivElement>(null);
  const heroProgress = useRef(0);
  useSiteMotion(root, heroProgress);

  const jump = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    scrollToHash(hash);
  };

  return (
    <div ref={root}>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <Nav t={t} lang={lang} />

      <main id="main">
        {/* ------------------------------------------------------------ HERO */}
        <section className="hero" id="top" aria-label="Stefan Vasilescu">
          <div className="hero__field" data-hero-field>
            <LightField progress={heroProgress} />
          </div>

          <div className="hero__inner wrap">
            <div className="hero__meta">
              <div className="hero__meta-col" data-hero-in>
                <span className="label label--index">{t.hero.role}</span>
              </div>
              <div className="hero__meta-col" data-hero-in style={{ textAlign: 'right' }}>
                <span className="label">{t.hero.place}</span>
              </div>
            </div>

            <h1 className="hero__title" aria-label="Stefan Vasilescu" data-hero-title>
              <span className="line-mask" aria-hidden="true">
                <span className="l1">
                  <Chars text="Stefan" />
                </span>
              </span>{' '}
              <span className="line-mask" aria-hidden="true">
                <span className="l2">
                  <Chars text="Vasilescu" />
                </span>
              </span>
            </h1>

            <div className="hero__base grid">
              <div className="hero__status" data-hero-in>
                <span className="label" style={{ color: 'var(--ink-2)' }}>
                  <span className="dot" aria-hidden="true" />
                  {t.hero.available}
                </span>
                <span className="label">
                  {t.hero.local} <Clock />
                </span>
              </div>

              <p className="hero__lede" data-hero-in>
                {t.hero.lede}
              </p>

              <div className="hero__actions" data-hero-in>
                <Magnetic>
                  <a className="btn btn--solid" href="#work" onClick={(e) => jump(e, '#work')}>
                    {t.hero.primary}
                    <ArrowDown />
                  </a>
                </Magnetic>
                <a className="ulink" href="#contact" onClick={(e) => jump(e, '#contact')}>
                  {t.hero.secondary}
                </a>
              </div>
            </div>
          </div>

          <div className="hero__scroll" data-hero-in aria-hidden="true">
            <span className="label">{t.hero.scroll}</span>
            <span className="scroll-line" />
          </div>
        </section>

        {/* ------------------------------------------------------- STATEMENT */}
        <section className="section statement" aria-labelledby="about-label">
          <div className="wrap grid">
            <div className="statement__aside">
              <h2 className="label label--index" id="about-label" data-reveal>
                {t.statement.label}
              </h2>
              <figure className="portrait" data-portrait>
                <img src="/stefan-vasilescu-portrait.jpg" alt="Stefan Vasilescu" width={800} height={800} loading="lazy" decoding="async" />
              </figure>
            </div>
            <div className="statement__body">
              <p className="statement__text" data-words>
                {t.statement.text.split(' ').map((w, i) => (
                  <span className="word" key={i}>
                    {w}{' '}
                  </span>
                ))}
              </p>
              <dl className="statement__facts" data-stagger>
                {t.statement.facts.map((f) => (
                  <div className="fact" key={f.k} data-stagger-item>
                    <dt>{f.k}</dt>
                    <dd>{f.v}</dd>
                  </div>
                ))}
              </dl>
              <a className="cv-link" href={t.statement.cvHref} target="_blank" rel="noopener" data-reveal>
                <span className="cv-link__label">{t.statement.cv}</span>
                <span className="cv-link__meta">{t.statement.cvMeta}</span>
                <ArrowDown />
              </a>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ WORK */}
        <section className="section work" id="work" aria-labelledby="work-title">
          <div className="wrap">
            <div className="work__head grid">
              <span className="label label--index" data-reveal>
                {t.work.label}
              </span>
              <h2 className="h2" id="work-title" data-split>
                {t.work.title}
              </h2>
              <p className="work__count" data-reveal>
                {pad(projects.length)} / {lang === 'en' ? 'projects' : 'proiecte'}
                <br />
                {lang === 'en' ? 'Web, mobile, commerce' : 'Web, mobil, comerț'}
              </p>
            </div>

            <ol className="work__list">
              {projects.map((p, i) => {
                const primary = p.links[0];
                return (
                  <li className="project grid" key={p.id} data-project>
                    <a
                      className="project__media"
                      data-frame={p.frame}
                      href={primary.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.title} — ${primary.label}`}
                      data-media
                      data-cursor={t.work.view}
                    >
                      <div className="project__img" data-parallax>
                        <img
                          src={p.image.src}
                          srcSet={p.image.srcSet}
                          sizes="(max-width: 1100px) 92vw, 60vw"
                          width={p.image.w}
                          height={p.image.h}
                          alt={p.imageAlt}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </a>

                    <div className="project__info" data-stagger>
                      <span className="project__num" data-stagger-item>
                        {pad(i + 1)} — {pad(projects.length)}
                      </span>
                      <h3 className="project__title" data-stagger-item>
                        {p.title}
                      </h3>
                      <p className="project__kind" data-stagger-item>
                        {p.kind[lang]}
                      </p>
                      <p className="project__summary" data-stagger-item>
                        {p.summary[lang]}
                      </p>
                      <dl className="project__meta" data-stagger-item>
                        <div>
                          <dt>{t.work.role}</dt>
                          <dd>{p.role[lang]}</dd>
                        </div>
                        <div>
                          <dt>{t.work.stack}</dt>
                          <dd>{p.stack.join(', ')}</dd>
                        </div>
                      </dl>
                      <div className="project__links" data-stagger-item>
                        {p.links.map((l) => (
                          <a className="ulink" key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                            {l.label}
                            <ArrowNE />
                            <span className="sr-only"> — {p.title}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ------------------------------------------------------------- LAB */}
        <section className="section lab" id="lab" aria-labelledby="lab-title">
          <div className="wrap">
            <div className="lab__head grid">
              <span className="label label--index" data-reveal>
                {t.lab.label}
              </span>
              <h2 className="h2" id="lab-title" data-split>
                {t.lab.title}
              </h2>
              <p className="lede" data-reveal>
                {t.lab.lede}
              </p>
            </div>
            <ul className="lab__list" data-stagger>
              {lab.map((x, i) => (
                <li className="lab__row grid" key={x.id} data-stagger-item>
                  <span className="lab__num">{pad(i + 1)}</span>
                  <h3 className="lab__title">{x.title}</h3>
                  <p className="lab__note">{x.note[lang]}</p>
                  <span className="lab__stack">{x.stack}</span>
                  <span className="lab__status">{x.status[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ----------------------------------------------------------- STACK */}
        <section className="section stack" id="stack" aria-labelledby="stack-title">
          <div className="wrap grid">
            <div className="stack__head">
              <span className="label label--index" data-reveal>
                {t.stack.label}
              </span>
              <h2 className="h2" id="stack-title" data-split>
                {t.stack.title}
              </h2>
              <p className="lede" data-reveal>
                {t.stack.lede}
              </p>
            </div>
            <div className="stack__cols">
              {capabilities.map((c, i) => (
                <div className="stack__group" key={c.key} data-stagger>
                  <h3 data-stagger-item>
                    <span>{c.title[lang]}</span>
                    <span className="mono" style={{ fontSize: 'var(--t-micro)' }}>
                      {pad(i + 1)}
                    </span>
                  </h3>
                  <ul data-stagger-item>
                    {c.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ EXPERIENCE */}
        <section className="section exp" id="experience" aria-labelledby="exp-title">
          <div className="wrap">
            <div className="exp__head grid">
              <span className="label label--index" data-reveal>
                {t.experience.label}
              </span>
              <h2 className="h2" id="exp-title" data-split>
                {t.experience.title}
              </h2>
            </div>
            <ol className="exp__list" data-stagger>
              {experience.map((x) => (
                <li className="exp__row grid" key={x.org} data-stagger-item>
                  <span className="exp__period">{x.period[lang]}</span>
                  <h3 className="exp__role">
                    {x.role[lang]}
                    {x.href ? (
                      <a className="exp__org ulink" href={x.href} target="_blank" rel="noopener noreferrer">
                        {x.org}
                        <ArrowNE />
                      </a>
                    ) : (
                      <span className="exp__org">{x.org}</span>
                    )}
                  </h3>
                  <p className="exp__note">{x.note[lang]}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* --------------------------------------------------------- CONTACT */}
        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="contact__glow" data-contact-glow aria-hidden="true" />
          <div className="wrap">
            <div className="contact__head grid">
              <span className="label label--index" data-reveal>
                {t.contact.label}
              </span>
              <h2 className="contact__title" id="contact-title" data-split>
                <span className="l1" style={{ display: 'block' }}>
                  {t.contact.title[0]}
                </span>
                <span className="l2" style={{ display: 'block' }}>
                  {t.contact.title[1]}
                </span>
              </h2>
            </div>

            <div className="contact__body grid">
              <div className="contact__side" data-stagger>
                <p className="lede" data-stagger-item>
                  {t.contact.lede}
                </p>
                <div data-stagger-item>
                  <span className="label" style={{ marginBottom: 14, display: 'flex' }}>
                    {t.contact.or}
                  </span>
                  <Magnetic strength={0.12}>
                    <a className="contact__email ulink" href={`mailto:${EMAIL}`}>
                      {EMAIL}
                    </a>
                  </Magnetic>
                </div>
                <div className="contact__socials" data-stagger-item>
                  {socials.map((s) => (
                    <a className="ulink" key={s.href} href={s.href} target="_blank" rel="noopener noreferrer me">
                      {s.label}
                      <ArrowNE />
                    </a>
                  ))}
                </div>
              </div>
              <ContactForm t={t} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <span>
            © {new Date().getFullYear()} Stefan Vasilescu. {t.footer.rights}
          </span>
          <div className="footer__links">
            <span className="label" style={{ minHeight: 44 }}>
              Piatra Neamț <Clock />
            </span>
            <a className="ulink" href={lang === 'en' ? '/ro/' : '/'} hrefLang={lang === 'en' ? 'ro' : 'en'}>
              {t.nav.other}
            </a>
            <a className="ulink" href="#top" onClick={(e) => jump(e, '#top')}>
              {t.footer.top}
            </a>
          </div>
        </div>
      </footer>

      <div className="cursor-tag glass" data-cursor-tag aria-hidden="true">
        {t.work.view}
      </div>
      <div className="grain" aria-hidden="true" />
    </div>
  );
}
