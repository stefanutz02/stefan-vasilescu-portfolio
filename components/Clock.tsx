'use client';

import { useEffect, useState } from 'react';
import { TIMEZONE } from '@/lib/content';

function now() {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: TIMEZONE, hour12: false }).format(new Date());
}

/* Local time in Piatra Neamț. Renders a stable placeholder on the server so hydration matches. */
export function Clock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    setTime(now());
    const id = setInterval(() => setTime(now()), 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <time suppressHydrationWarning style={{ fontVariantNumeric: 'tabular-nums' }}>
      {time ?? '--:--'}
    </time>
  );
}
