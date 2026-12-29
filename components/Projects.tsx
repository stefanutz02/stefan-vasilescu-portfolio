'use client';

import { useRef } from 'react';
import { projects, type Dict, type Lang, type Project } from '@/lib/content';
import { ArrowNE } from './Icons';

type LenisLike = { stop(): void; start(): void };
const lenis = () => (window as unknown as { __lenis?: LenisLike }).__lenis;

function Links({ project, className }: { project: Project; className: string }) {
  return (
    <div className={className}>
      {project.links.map((l) => (
        <a className="ulink" key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
          {l.label}
          <ArrowNE />
          <span className="sr-only"> — {project.title}</span>
        </a>
      ))}
    </div>
  );
}

/* A small card. The title button covers the card and opens the details; the links stay on top of it. */
function Card({ project: p, t, lang }: { project: Project; t: Dict; lang: Lang }) {
  const dialog = useRef<HTMLDialogElement>(null);

  const open = () => {
    dialog.current?.showModal();
    lenis()?.stop();
  };
  const close = () => dialog.current?.close();

  return (
    <li className="card-cell" data-stagger-item>
      <article className="card">
        <div className="card__media">
          <img
            src={p.image.src}
            srcSet={p.image.srcSet}
            sizes="(max-width: 720px) 46vw, (max-width: 1099px) 23vw, 19vw"
            width={p.image.w}
            height={p.image.h}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
        <h3 className="card__title">
          <button type="button" className="card__open" onClick={open} aria-haspopup="dialog">
            {p.title}
          </button>
        </h3>
        <p className="card__kind">{p.kind[lang]}</p>
        <Links project={p} className="card__links" />
      </article>

      <dialog
        className="detail"
        ref={dialog}
        aria-labelledby={`project-${p.id}`}
        data-lenis-prevent
        onClose={() => lenis()?.start()}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="detail__panel">
          <button type="button" className="detail__close" onClick={close} aria-label={t.nav.close}>
            <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="m2.5 2.5 9 9M11.5 2.5l-9 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
          <div className="detail__media">
            <img
              src={p.image.src}
              srcSet={p.image.srcSet}
              sizes="(max-width: 720px) 100vw, 680px"
              width={p.image.w}
              height={p.image.h}
              alt={p.imageAlt}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="detail__body">
            <h3 className="detail__title" id={`project-${p.id}`}>
              {p.title}
            </h3>
            <p className="detail__kind">{p.kind[lang]}</p>
            <p className="detail__summary">{p.summary[lang]}</p>
            <dl className="detail__meta">
              <div>
                <dt>{t.work.role}</dt>
                <dd>{p.role[lang]}</dd>
              </div>
              <div>
                <dt>{t.work.stack}</dt>
                <dd>{p.stack.join(', ')}</dd>
              </div>
            </dl>
            <Links project={p} className="detail__links" />
          </div>
        </div>
      </dialog>
    </li>
  );
}

export function Projects({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <ol className="work__list" data-stagger>
      {projects.map((p) => (
        <Card key={p.id} project={p} t={t} lang={lang} />
      ))}
    </ol>
  );
}
