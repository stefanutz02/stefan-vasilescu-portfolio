<div align="center">

# Stefan Vasilescu - Portfolio

**The source of [stefanvasilescu.com](https://stefanvasilescu.com): a bilingual, motion-driven, single-page portfolio.**

Full-stack developer from Piatra Neamț, Romania - CEO of [Vesko](https://vesko.ro) - Co-founder of [Era Innovations](https://erainnovations.ro)

[![Release](https://img.shields.io/github/v/release/stefanutz02/stefan-vasilescu-portfolio?style=flat-square)](https://github.com/stefanutz02/stefan-vasilescu-portfolio/releases/latest)
![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3-0AE448?style=flat-square)

<img src="docs/screenshots/hero.webp" alt="Hero: the name Stefan Vasilescu over a lit planet limb" width="100%" />

</div>

## Version 3

A full redesign: OLED black, one blue light source, Geist typography, a WebGL hero and scroll-driven motion.

| Work | Lab |
|---|---|
| ![Selected work](docs/screenshots/work.webp) | ![Hardware lab](docs/screenshots/lab.webp) |
| **Stack** | **Experience** |
| ![Stack](docs/screenshots/stack.webp) | ![Experience](docs/screenshots/experience.webp) |

![Contact section](docs/screenshots/contact.webp)

<p align="center"><img src="docs/screenshots/mobile.webp" alt="Mobile view in English and Romanian" width="60%" /></p>

## Features

- English at `/` and Romanian at `/ro/`, with hreflang alternates
- WebGL hero shader, GSAP (ScrollTrigger, SplitText) and Lenis smooth scrolling
- Respects `prefers-reduced-motion`, with fallbacks for reduced transparency and high contrast
- Per-language titles, share images, sitemap and `ProfilePage` + `Person` structured data
- Static export with an Apache / DirectAdmin `.htaccess`

## Projects shown

| Project | What it is |
|---|---|
| [Orario](https://github.com/stefanutz02/orario) | Timetable generator for Romanian schools |
| [Obiectiv Imobiliare](https://play.google.com/store/apps/details?id=com.obiectivimobiliare.app) | Real estate app for iOS and Android |
| [Humanity Without Exception](https://humanitywithoutexception.org) | Website and dashboard for a humanitarian initiative |
| [Afterglow](https://github.com/stefanutz02/afterglow) | Turns concert clips into aftermovies and posts |
| [Sentry](https://github.com/stefanutz02/sentry) | SOS button for the people you trust |
| [Vesko](https://github.com/stefanutz02/vesko-website) | Digital studio website |
| [STFBus](https://github.com/stefanutz02/stf-bus) | Live public transport concept |
| [Era Innovations](https://erainnovations.ro) | Studio website and API |
| [Arhiva Note](https://github.com/stefanutz02/arhiva-note) | Local-first school records |
| [Anya Events](https://anya-events.ro) | Shopify store for event décor |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3100
npm run build    # static site in dist/
```

The CV files and their generator are not part of this repository, so the CV download link does not work in a fresh clone.

## Where things live

| What | File |
|---|---|
| Copy, projects, experience, stack (EN + RO) | `lib/content.ts` |
| SEO metadata and JSON-LD | `lib/seo.ts` |
| Design tokens and section styles | `app/globals.css` |
| Page composition | `components/Site.tsx` |
| Project cards and details | `components/Projects.tsx` |
| Scroll and entrance motion | `components/useSiteMotion.ts` |
| Hero shader | `components/LightField.tsx` |
| Navigation | `components/Nav.tsx` |
| Contact form | `components/ContactForm.tsx` |
| Icons and share images | `scripts/brand.mjs` |

## Deploy

Run `npm run build` and upload the contents of `dist/`, including `.htaccess`, to `public_html`.

## License

- **Code:** [MIT](LICENSE).
- **Content** (text, photos, screenshots, icons, the SV monogram and the name and identity): [CC BY-NC-SA 4.0](LICENSE-CONTENT).

Reuse the code for your own portfolio, with your own content. Do not deploy a copy that carries my name, photo or project descriptions.

## Contact

[stefan@stefanvasilescu.com](mailto:stefan@stefanvasilescu.com) - [GitHub](https://github.com/stefanutz02) - [LinkedIn](https://linkedin.com/in/stefanvasilescu)
