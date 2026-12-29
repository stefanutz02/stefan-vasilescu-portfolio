export type Lang = 'en' | 'ro';

export const EMAIL = 'contact@stefanvasilescu.com';
export const CONTACT_API_URL = 'https://email-api.stefanvasilescu.com/contact';
export const TIMEZONE = 'Europe/Bucharest';

export const socials = [
  { label: 'GitHub', href: 'https://github.com/stefanutz02' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/stefanvasilescu' },
  { label: 'X', href: 'https://twitter.com/stefanutz02' },
] as const;

export interface Link {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  title: string;
  /** Short line under the title: what it is. */
  kind: Record<Lang, string>;
  summary: Record<Lang, string>;
  role: Record<Lang, string>;
  stack: string[];
  image: { src: string; srcSet?: string; w: number; h: number };
  imageAlt: string;
  links: Link[];
}

export const projects: Project[] = [
  {
    id: 'orario',
    title: 'Orario',
    kind: { en: 'Timetabling for Romanian schools', ro: 'Orare pentru școlile din România' },
    summary: {
      en: 'A custom solver — MRV backtracking, ejection chains and simulated annealing — builds a full school timetable in seconds. It never breaks a teacher’s availability, explains every blocked slot and suggests swaps between classes.',
      ro: 'Un solver propriu — backtracking MRV, lanțuri de ejecție și simulated annealing — construiește orarul complet al unei școli în câteva secunde. Nu încalcă niciodată disponibilitatea profesorilor, explică fiecare blocaj și propune schimburi între clase.',
    },
    role: { en: 'Solver, product, full stack', ro: 'Solver, produs, full stack' },
    stack: ['React', 'TypeScript', 'Node.js', 'MySQL'],
    image: { src: '/work/orario.webp', w: 800, h: 450 },
    imageAlt: 'Orario timetable editor showing a weekly class schedule with move suggestions',
    links: [
      { label: 'Live', href: 'https://orario.stefanvasilescu.com' },
      { label: 'Source', href: 'https://github.com/stefanutz02/orario' },
    ],
  },
  {
    id: 'obiectiv-imobiliare',
    title: 'Obiectiv Imobiliare',
    kind: { en: 'Real estate app, iOS and Android', ro: 'Aplicație imobiliară, iOS și Android' },
    summary: {
      en: 'A listings app on both stores, kept in sync with the ImmoFlux CRM and the agency’s WordPress site. Accounts, saved homes and an AI assistant that answers questions about any listing.',
      ro: 'O aplicație de anunțuri publicată în ambele magazine, sincronizată cu CRM-ul ImmoFlux și cu site-ul WordPress al agenției. Conturi, locuințe salvate și un asistent AI care răspunde la întrebări despre orice anunț.',
    },
    role: { en: 'Mobile, API, integrations', ro: 'Mobil, API, integrări' },
    stack: ['React Native', 'Expo', 'Node.js', 'Groq'],
    image: { src: '/work/obiectiv-imobiliare.webp', w: 800, h: 450 },
    imageAlt: 'Obiectiv Imobiliare app open on an iPhone, showing property search',
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/ro/app/obiectiv-imobiliare/id6754935818?l=ro' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.obiectivimobiliare.app&hl=ro' },
    ],
  },
  {
    id: 'humanity-without-exception',
    title: 'Humanity Without Exception',
    kind: { en: 'Humanitarian initiative website', ro: 'Site pentru o inițiativă umanitară' },
    summary: {
      en: 'A website in 11 languages whose 3D scene moves as you scroll, with a dashboard behind it: volunteer applications, contracts signed online, donations and a blog.',
      ro: 'Un site în 11 limbi, cu o scenă 3D care se mișcă odată cu derularea, și un panou în spatele lui: înscrieri de voluntari, contracte semnate online, donații și blog.',
    },
    role: { en: 'Design, full stack', ro: 'Design, full stack' },
    stack: ['three.js', 'JavaScript', 'Node.js', 'SQLite'],
    image: { src: '/work/humanity-without-exception-1280.webp', srcSet: '/work/humanity-without-exception-640.webp 640w, /work/humanity-without-exception-1280.webp 1280w', w: 1280, h: 800 },
    imageAlt: 'Humanity Without Exception homepage with a row of 3D wooden figures',
    links: [
      { label: 'Live', href: 'https://humanitywithoutexception.org' },
    ],
  },
  {
    id: 'afterglow',
    title: 'Afterglow',
    kind: { en: 'Concert clips into aftermovies', ro: 'Aftermovie din clipuri de concert' },
    summary: {
      en: 'Turns phone clips from a concert into a week of posts. It listens for the drops, picks the strongest moments, cuts them on the beat and writes the captions. Built with the Era Innovations team at the Hackstage.ai 2026 hackathon.',
      ro: 'Transformă clipurile filmate cu telefonul la un concert în postări pentru o săptămână. Ascultă muzica, alege momentele cele mai puternice, le montează pe beat și scrie textele. Făcut cu echipa Era Innovations la hackathonul Hackstage.ai 2026.',
    },
    role: { en: 'Development', ro: 'Dezvoltare' },
    stack: ['Next.js', 'Python', 'FastAPI', 'FFmpeg', 'Gemini'],
    image: { src: '/work/afterglow-1280.webp', srcSet: '/work/afterglow-640.webp 640w, /work/afterglow-1280.webp 1280w', w: 1280, h: 800 },
    imageAlt: 'Afterglow homepage with the headline The show is over. The content starts now.',
    links: [
      { label: 'Live', href: 'https://afterglow.erainnovations.ro' },
      { label: 'Source', href: 'https://github.com/stefanutz02/afterglow' },
    ],
  },
  {
    id: 'sentry',
    title: 'Sentry',
    kind: { en: 'SOS button for people you trust', ro: 'Buton SOS pentru cei apropiați' },
    summary: {
      en: 'Hold one button for three seconds and everyone in your group gets an alarm, an email and your location. It installs from the browser on Android and iPhone, and keeps retrying until the server confirms.',
      ro: 'Ții apăsat un buton trei secunde și toți cei din grup primesc o alarmă, un e-mail și locația ta. Se instalează din browser pe Android și iPhone și reîncearcă până când serverul confirmă.',
    },
    role: { en: 'Product, full stack', ro: 'Produs, full stack' },
    stack: ['PWA', 'Node.js', 'Express', 'Web Push'],
    image: { src: '/work/sentry-1280.webp', srcSet: '/work/sentry-640.webp 640w, /work/sentry-1280.webp 1280w', w: 1280, h: 800 },
    imageAlt: 'Three Sentry screens: the SOS button, let go to send, and the alarm a group member receives',
    links: [
      { label: 'Live', href: 'https://sentry.stefanvasilescu.com' },
      { label: 'Source', href: 'https://github.com/stefanutz02/sentry' },
    ],
  },
  {
    id: 'vesko',
    title: 'Vesko',
    kind: { en: 'Digital studio website', ro: 'Site pentru studio digital' },
    summary: {
      en: 'The website of Vesko, the studio I lead. Romanian and English, exported as static pages, with services, prices, work and a blog.',
      ro: 'Site-ul Vesko, studioul pe care îl conduc. În română și engleză, exportat ca pagini statice, cu servicii, prețuri, portofoliu și blog.',
    },
    role: { en: 'Design, front end', ro: 'Design, front end' },
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Framer Motion'],
    image: { src: '/work/vesko-1280.webp', srcSet: '/work/vesko-640.webp 640w, /work/vesko-1280.webp 1280w', w: 1280, h: 800 },
    imageAlt: 'Vesko homepage with the headline Construim site-uri, aplicații și platforme care aduc clienți',
    links: [
      { label: 'Live', href: 'https://vesko.ro' },
      { label: 'Source', href: 'https://github.com/stefanutz02/vesko-website' },
    ],
  },
  {
    id: 'stf-bus',
    title: 'STFBus',
    kind: { en: 'Live public transport concept', ro: 'Concept de transport public live' },
    summary: {
      en: 'A working concept for buses in Piatra Neamț: live positions on a map, arrival screens for stations, a passenger app and an admin panel. A GPS simulator stands in for real buses. Not affiliated with the local operator.',
      ro: 'Un concept funcțional pentru autobuzele din Piatra Neamț: poziții live pe hartă, ecrane cu sosiri în stații, aplicație pentru călători și panou de administrare. Un simulator GPS ține locul autobuzelor reale. Fără legătură cu operatorul local.',
    },
    role: { en: 'Product, full stack', ro: 'Produs, full stack' },
    stack: ['React', 'TypeScript', 'Fastify', 'Prisma', 'MapLibre'],
    image: { src: '/work/stf-bus-1280.webp', srcSet: '/work/stf-bus-640.webp 640w, /work/stf-bus-1280.webp 1280w', w: 1280, h: 800 },
    imageAlt: 'STFBus station screens in night and day mode, with the passenger map between them',
    links: [
      { label: 'Source', href: 'https://github.com/stefanutz02/stf-bus' },
    ],
  },
  {
    id: 'erainnovations',
    title: 'Era Innovations',
    kind: { en: 'Studio website and API', ro: 'Site și API pentru studio' },
    summary: {
      en: 'The public face of the software studio I co-founded: a fast Next.js front end on a separate API, written to load instantly and rank for the work we actually do.',
      ro: 'Fața publică a studioului software pe care l-am cofondat: un front end Next.js rapid peste un API separat, scris să se încarce instant și să fie găsit pentru ce facem cu adevărat.',
    },
    role: { en: 'Design, front end, API', ro: 'Design, front end, API' },
    stack: ['Next.js', 'React', 'Tailwind CSS'],
    image: { src: '/work/erainnovations-fold-1280.webp', srcSet: '/work/erainnovations-fold-640.webp 640w, /work/erainnovations-fold-1280.webp 1280w, /work/erainnovations-fold-2160.webp 2160w', w: 2160, h: 1350 },
    imageAlt: 'Era Innovations homepage with the headline Inovăm. Construim. Schimbăm.',
    links: [
      { label: 'Live', href: 'https://erainnovations.ro' },
      { label: 'Source', href: 'https://github.com/stefanutz02/era-innovations-website' },
    ],
  },
  {
    id: 'arhiva-note',
    title: 'Arhiva Note',
    kind: { en: 'Local-first school records', ro: 'Catalog școlar local' },
    summary: {
      en: 'Grades, absences, averages, homework and timetable for students and parents, with grade simulations and five printable reports. No account and no cloud: everything lives in one SQLite file.',
      ro: 'Note, absențe, medii, teme și orar pentru elevi și părinți, cu simulări de medii și cinci rapoarte gata de printat. Fără cont și fără cloud: totul stă într-un singur fișier SQLite.',
    },
    role: { en: 'Product, full stack', ro: 'Produs, full stack' },
    stack: ['React', 'TypeScript', 'Express', 'SQLite'],
    image: { src: '/work/arhiva-note.webp', w: 800, h: 450 },
    imageAlt: 'Arhiva Note dashboard with a class average, absences and grade charts',
    links: [{ label: 'Source', href: 'https://github.com/stefanutz02/arhiva-note' }],
  },
  {
    id: 'anya-events',
    title: 'Anya Events',
    kind: { en: 'Shopify store for event décor', ro: 'Magazin Shopify pentru evenimente' },
    summary: {
      en: 'A storefront for wedding and christening décor that ships across Romania and Europe, with prices shown in the visitor’s currency.',
      ro: 'Un magazin pentru decorațiuni de nuntă și botez care livrează în toată România și Europa, cu prețuri afișate în moneda vizitatorului.',
    },
    role: { en: 'Theme, store setup', ro: 'Temă, configurare magazin' },
    stack: ['Shopify', 'Liquid'],
    image: { src: '/work/anya-events-fold-1280.webp', srcSet: '/work/anya-events-fold-640.webp 640w, /work/anya-events-fold-1280.webp 1280w, /work/anya-events-fold-2160.webp 2160w', w: 2160, h: 1350 },
    imageAlt: 'Anya Events storefront with embroidered christening towels',
    links: [{ label: 'Live', href: 'https://anya-events.ro' }],
  },
];

export const lab = [
  {
    id: 'era-weather',
    title: 'ERA Weather',
    note: { en: 'Weather station with IoT sensors and live telemetry', ro: 'Stație meteo cu senzori IoT și telemetrie live' },
    stack: 'Embedded C · MQTT',
    status: { en: 'In progress', ro: 'În lucru' },
  },
  {
    id: 'vesko-rover',
    title: 'Vesko Rover',
    note: { en: 'Ground vehicle with computer vision and path planning', ro: 'Vehicul terestru cu viziune artificială și planificare de traseu' },
    stack: 'Python · OpenCV · ROS',
    status: { en: 'Prototype', ro: 'Prototip' },
  },
] as const;

export const experience = [
  {
    period: { en: '2026 — now', ro: '2026 — prezent' },
    role: { en: 'CEO & Lead Developer', ro: 'CEO și Lead Developer' },
    org: 'Vesko Software',
    href: 'https://vesko.ro',
    note: {
      en: 'Product direction, architecture and the code itself, for software we build and sell.',
      ro: 'Direcția produselor, arhitectura și codul propriu-zis, pentru software pe care îl construim și îl vindem.',
    },
  },
  {
    period: { en: '2025 — now', ro: '2025 — prezent' },
    role: { en: 'Co-founder', ro: 'Co-fondator' },
    org: 'Era Innovations',
    href: 'https://erainnovations.ro',
    note: {
      en: 'Custom software for companies, and our own platforms for education and real estate.',
      ro: 'Software la comandă pentru companii și platformele noastre pentru educație și imobiliare.',
    },
  },
  {
    period: { en: '2020 — 2025', ro: '2020 — 2025' },
    role: { en: 'Full-stack developer', ro: 'Dezvoltator full-stack' },
    org: 'Freelance & contract',
    href: undefined,
    note: {
      en: 'Web and mobile products end to end for clients in fintech, real estate and logistics.',
      ro: 'Produse web și mobile de la cap la coadă, pentru clienți din fintech, imobiliare și logistică.',
    },
  },
] as const;

export const capabilities = [
  {
    key: 'interfaces',
    title: { en: 'Interfaces', ro: 'Interfețe' },
    items: ['React', 'Next.js', 'TypeScript', 'React Native', 'Expo', 'Flutter'],
  },
  {
    key: 'systems',
    title: { en: 'Systems', ro: 'Sisteme' },
    items: ['Node.js', 'Express', 'PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'],
  },
  {
    key: 'machines',
    title: { en: 'Infrastructure & hardware', ro: 'Infrastructură și hardware' },
    items: ['Docker', 'Linux', 'Git', 'Raspberry Pi', 'MQTT', 'OpenCV'],
  },
] as const;

export const dict = {
  en: {
    skip: 'Skip to content',
    nav: { work: 'Work', lab: 'Lab', stack: 'Stack', experience: 'Experience', contact: 'Contact', menu: 'Menu', close: 'Close', other: 'Română', otherShort: 'RO', home: 'Stefan Vasilescu, home' },
    hero: {
      role: 'Full-stack developer',
      place: 'Piatra Neamț, Romania',
      lede: 'I design and build software end to end — the interface, the API and the database under it. CEO of Vesko Software, co-founder of Era Innovations.',
      primary: 'See selected work',
      secondary: 'Get in touch',
      available: 'Taking on new projects',
      local: 'Local time',
      scroll: 'Scroll',
    },
    statement: {
      label: 'About',
      text: 'In 2020, during lockdown, I set up free programming and robotics classes for other students. Since then I have built a robot that hands out medication on schedule, run two online stores, and shipped a real estate app to both app stores. Today I am in high school, lead Vesko Software and co-founded Era Innovations. Off screen, I am a first-aid volunteer.',
      facts: [
        { k: 'Writing code since', v: '2020' },
        { k: 'English', v: 'C2 · EF SET 84/100' },
        { k: 'TECHNO-VOC 2026, ICT', v: '1st prize' },
      ],
      cv: 'Download CV',
      cvHref: '/cv/Stefan_Vasilescu_CV_EN.pdf',
      cvMeta: 'PDF · 2 pages',
    },
    work: {
      label: 'Selected work',
      title: 'Products in the wild.',
      role: 'Role',
      stack: 'Stack',
    },
    lab: {
      label: 'Lab',
      title: 'Off the screen.',
      lede: 'Hardware I build when the code needs to touch the real world.',
    },
    stack: {
      label: 'Stack',
      title: 'One person, the whole stack.',
      lede: 'Fewer handoffs means nothing gets lost between the design file and production. These are the tools I reach for daily.',
    },
    experience: { label: 'Experience', title: 'Where I build.' },
    contact: {
      label: 'Contact',
      title: ['Have something', 'worth building?'],
      lede: 'Tell me what you are working on and when it needs to ship. Every message reaches me directly.',
      name: 'Name',
      email: 'Email',
      message: 'Project',
      messageHint: 'What are you building, and by when?',
      send: 'Send message',
      sending: 'Sending',
      sent: 'Message sent. I will get back to you soon.',
      error: 'That did not go through. Please try again, or write to me directly.',
      required: 'Please fill this in.',
      invalidEmail: 'This email address looks incomplete.',
      or: 'Or write directly',
    },
    footer: { rights: 'All rights reserved.', top: 'Back to top', built: 'Designed and built by me' },
  },
  ro: {
    skip: 'Sari la conținut',
    nav: { work: 'Proiecte', lab: 'Lab', stack: 'Stack', experience: 'Experiență', contact: 'Contact', menu: 'Meniu', close: 'Închide', other: 'English', otherShort: 'EN', home: 'Ștefan Vasilescu, acasă' },
    hero: {
      role: 'Dezvoltator full-stack',
      place: 'Piatra Neamț, România',
      lede: 'Proiectez și construiesc software de la cap la coadă — interfața, API-ul și baza de date de dedesubt. CEO Vesko Software, co-fondator Era Innovations.',
      primary: 'Vezi proiectele',
      secondary: 'Scrie-mi',
      available: 'Accept proiecte noi',
      local: 'Ora locală',
      scroll: 'Derulează',
    },
    statement: {
      label: 'Despre',
      text: 'În 2020, în pandemie, am pornit cursuri gratuite de programare și robotică pentru alți elevi. De atunci am construit un robot care administrează medicamentele la oră, am gestionat două magazine online și am publicat o aplicație imobiliară în ambele magazine de aplicații. Astăzi sunt elev de liceu, conduc Vesko Software și sunt co-fondator Era Innovations. În afara ecranului, sunt voluntar în prim ajutor.',
      facts: [
        { k: 'Scriu cod din', v: '2020' },
        { k: 'Engleză', v: 'C2 · EF SET 84/100' },
        { k: 'TECHNO-VOC 2026, T.I.C.', v: 'Premiul I' },
      ],
      cv: 'Descarcă CV-ul',
      cvHref: '/cv/Stefan_Vasilescu_CV_RO.pdf',
      cvMeta: 'PDF · 2 pagini',
    },
    work: {
      label: 'Proiecte alese',
      title: 'Produse în lumea reală.',
      role: 'Rol',
      stack: 'Stack',
    },
    lab: {
      label: 'Lab',
      title: 'Dincolo de ecran.',
      lede: 'Hardware pe care îl construiesc atunci când codul trebuie să atingă lumea reală.',
    },
    stack: {
      label: 'Stack',
      title: 'Un singur om, tot stack-ul.',
      lede: 'Mai puține predări înseamnă că nimic nu se pierde între fișierul de design și producție. Acestea sunt uneltele pe care le folosesc zilnic.',
    },
    experience: { label: 'Experiență', title: 'Unde construiesc.' },
    contact: {
      label: 'Contact',
      title: ['Ai ceva care', 'merită construit?'],
      lede: 'Spune-mi la ce lucrezi și când trebuie să fie gata. Fiecare mesaj ajunge direct la mine.',
      name: 'Nume',
      email: 'Email',
      message: 'Proiect',
      messageHint: 'Ce construiești și până când?',
      send: 'Trimite mesajul',
      sending: 'Se trimite',
      sent: 'Mesaj trimis. Revin cu un răspuns în curând.',
      error: 'Mesajul nu a ajuns. Încearcă din nou sau scrie-mi direct.',
      required: 'Completează acest câmp.',
      invalidEmail: 'Adresa de email pare incompletă.',
      or: 'Sau scrie-mi direct',
    },
    footer: { rights: 'Toate drepturile rezervate.', top: 'Înapoi sus', built: 'Proiectat și construit de mine' },
  },
} as const;

export type Dict = (typeof dict)[Lang];
