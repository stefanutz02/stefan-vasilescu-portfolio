'use client';

import { useState } from 'react';
import { CONTACT_API_URL, type Dict } from '@/lib/content';
import { ArrowRight } from './Icons';

type Field = 'name' | 'email' | 'message';
type Status = 'idle' | 'sending' | 'sent' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm({ t }: { t: Dict }) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [serverError, setServerError] = useState('');

  const validate = (data: Record<Field, string>) => {
    const e: Partial<Record<Field, string>> = {};
    if (!data.name.trim()) e.name = t.contact.required;
    if (!data.email.trim()) e.email = t.contact.required;
    else if (!EMAIL_RE.test(data.email.trim())) e.email = t.contact.invalidEmail;
    if (!data.message.trim()) e.message = t.contact.required;
    return e;
  };

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const data = {
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      message: String(fd.get('message') ?? ''),
    };
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(e)[0]}"]`)?.focus();
      return;
    }
    setStatus('sending');
    setServerError('');
    try {
      const res = await fetch(CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      let body: { success?: boolean; error?: string } = {};
      try {
        body = await res.json();
      } catch {}
      if (res.ok && body.success) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus('error');
        setServerError(body.error || t.contact.error);
      }
    } catch {
      setStatus('error');
      setServerError(t.contact.error);
    }
  };

  const clear = (f: Field) => errors[f] && setErrors((e) => ({ ...e, [f]: undefined }));

  return (
    <form className="form glass" onSubmit={onSubmit} noValidate data-reveal>
      <div className="form__row">
        <div className="field" data-invalid={!!errors.name}>
          <label htmlFor="f-name">{t.contact.name}</label>
          <input
            id="f-name"
            name="name"
            autoComplete="name"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'f-name-err' : undefined}
            onInput={() => clear('name')}
          />
          {errors.name && (
            <span className="field__error" id="f-name-err">
              {errors.name}
            </span>
          )}
        </div>
        <div className="field" data-invalid={!!errors.email}>
          <label htmlFor="f-email">{t.contact.email}</label>
          <input
            id="f-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'f-email-err' : undefined}
            onInput={() => clear('email')}
          />
          {errors.email && (
            <span className="field__error" id="f-email-err">
              {errors.email}
            </span>
          )}
        </div>
      </div>
      <div className="field" data-invalid={!!errors.message}>
        <label htmlFor="f-message">{t.contact.message}</label>
        <textarea
          id="f-message"
          name="message"
          placeholder={t.contact.messageHint}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'f-message-err' : undefined}
          onInput={() => clear('message')}
        />
        {errors.message && (
          <span className="field__error" id="f-message-err">
            {errors.message}
          </span>
        )}
      </div>
      <div className="form__foot">
        <p className="form__status" role="status" aria-live="polite" data-tone={status === 'sent' ? 'ok' : status === 'error' ? 'err' : undefined}>
          {status === 'sent' ? t.contact.sent : status === 'error' ? serverError : ''}
        </p>
        <button className="btn btn--solid" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? t.contact.sending : t.contact.send}
          <ArrowRight />
        </button>
      </div>
    </form>
  );
}
