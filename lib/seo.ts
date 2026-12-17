import type { Metadata } from 'next';
import { EMAIL, projects, socials, type Lang } from './content';

export const SITE_URL = 'https://stefanvasilescu.com';
export const NAME = 'Stefan Vasilescu';
export const LAST_MODIFIED = '2026-12-01';
const ALTERNATE_NAMES = ['Ștefan Vasilescu', 'Stefan Vasilescu Piatra Neamț', 'stefanutz02'];

export const PAGE_URL: Record<Lang, string> = {
  en: `${SITE_URL}/`,
  ro: `${SITE_URL}/ro/`,
};

const COPY = {
  en: {
    title: 'Stefan Vasilescu — Full-Stack Developer | Vesko Software',
    description:
      'Full-stack developer from Piatra Neamț, Romania. CEO of Vesko Software, co-founder of Era Innovations. Web and mobile apps built with React and Node.js.',
    locale: 'en_US',
    altLocale: 'ro_RO',
    ogImage: '/og-image.jpg',
    jobTitle: 'Full-Stack Developer',
  },
  ro: {
    title: 'Ștefan Vasilescu — Dezvoltator Full-Stack | Vesko Software',
    description:
      'Dezvoltator full-stack din Piatra Neamț. CEO Vesko Software, co-fondator Era Innovations. Aplicații web și mobile construite cu React și Node.js.',
    locale: 'ro_RO',
    altLocale: 'en_US',
    ogImage: '/og-image-ro.jpg',
    jobTitle: 'Dezvoltator Full-Stack',
  },
} as const;

export function buildMetadata(lang: Lang): Metadata {
  const c = COPY[lang];
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: c.title },
    description: c.description,
    applicationName: NAME,
    authors: [{ name: NAME, url: SITE_URL }],
    creator: NAME,
    alternates: {
      canonical: PAGE_URL[lang],
      languages: { en: PAGE_URL.en, ro: PAGE_URL.ro, 'x-default': PAGE_URL.en },
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/icon.svg', type: 'image/svg+xml' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      ],
      apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
    },
    manifest: '/manifest.json',
    openGraph: {
      type: 'profile',
      firstName: 'Stefan',
      lastName: 'Vasilescu',
      username: 'stefanutz02',
      locale: c.locale,
      alternateLocale: c.altLocale,
      url: PAGE_URL[lang],
      siteName: NAME,
      title: c.title,
      description: c.description,
      images: [{ url: c.ogImage, width: 1200, height: 630, alt: c.title }],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@stefanutz02',
      creator: '@stefanutz02',
      title: c.title,
      description: c.description,
      images: [c.ogImage],
    },
    robots: { index: true, follow: true },
  };
}

export function buildJsonLd(lang: Lang) {
  const c = COPY[lang];
  const url = PAGE_URL[lang];
  const person = `${SITE_URL}/#person`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${url}#webpage`,
        url,
        name: c.title,
        description: c.description,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': person },
        about: { '@id': person },
        dateModified: LAST_MODIFIED,
        primaryImageOfPage: `${SITE_URL}/og-image${lang === 'ro' ? '-ro' : ''}.jpg`,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: NAME,
        inLanguage: ['en', 'ro'],
        publisher: { '@id': person },
      },
      {
        '@type': 'Person',
        '@id': person,
        name: NAME,
        alternateName: ALTERNATE_NAMES,
        givenName: 'Stefan',
        familyName: 'Vasilescu',
        url: SITE_URL,
        image: `${SITE_URL}/stefan-vasilescu-portrait.jpg`,
        jobTitle: c.jobTitle,
        description: c.description,
        email: `mailto:${EMAIL}`,
        knowsLanguage: [
          { '@type': 'Language', name: 'Romanian', alternateName: 'ro' },
          { '@type': 'Language', name: 'English', alternateName: 'en' },
        ],
        alumniOf: {
          '@type': 'MiddleSchool',
          name: 'Școala Gimnazială nr. 5 Piatra Neamț',
          address: { '@type': 'PostalAddress', addressLocality: 'Piatra Neamț', addressCountry: 'RO' },
        },
        award: [
          lang === 'ro'
            ? 'Premiul I, Concursul Interjudețean TECHNO-VOC 2026, Competențe Digitale Aplicate (T.I.C.)'
            : '1st prize, TECHNO-VOC 2026 inter-county competition, Applied Digital Skills (ICT)',
        ],
        hasCredential: {
          '@type': 'EducationalOccupationalCredential',
          name: 'EF SET English Certificate, C2 Proficient (84/100)',
          credentialCategory: 'certificate',
          url: 'https://cert.efset.org/Sm9p8q',
        },
        homeLocation: {
          '@type': 'Place',
          name: 'Piatra Neamț, Romania',
          address: { '@type': 'PostalAddress', addressLocality: 'Piatra Neamț', addressCountry: 'RO' },
        },
        worksFor: [
          { '@type': 'Organization', name: 'Vesko Software', url: 'https://vesko.ro' },
          { '@type': 'Organization', name: 'Era Innovations', url: 'https://erainnovations.ro' },
        ],
        sameAs: socials.map((s) => s.href),
        knowsAbout: ['Full-Stack Development', 'React', 'Next.js', 'Node.js', 'React Native', 'TypeScript', 'Robotics', 'Internet of Things'],
      },
      {
        '@type': 'ItemList',
        name: lang === 'ro' ? 'Proiecte' : 'Projects',
        itemListElement: projects.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'CreativeWork',
            name: p.title,
            description: p.summary[lang],
            url: p.links[0]?.href,
            image: `${SITE_URL}${p.image.src}`,
            creator: { '@id': person },
          },
        })),
      },
    ],
  };
}

export const REL_ME = socials.map((s) => s.href);
