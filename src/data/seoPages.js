import { SITE } from './site.js';
import { cities } from './locations.js';
import { servicePages } from './servicePages.js';
import { guides, GUIDE_PUBLISHED } from './guides.js';
import { staticPages } from './staticPages.js';

const HOME_TITLE = 'Cash for Scrap & Junk Cars in Ontario | Free Towing | MapleCash4Cars';
const HOME_DESCRIPTION =
  'Get cash for your scrap, junk, old or accident-damaged car in Ontario, Canada. Free towing, same-day pickup in Toronto, Mississauga, Brampton, Hamilton, Ottawa and more. Free quote in 15 minutes.';

const howToSteps = [
  ['Request a quote', 'Tell us your vehicle year, make, model and condition through the quote form or by phone.'],
  ['Receive an offer', 'Our buyers review your details and send a fair, no-obligation cash offer.'],
  ['Schedule free pickup', 'We arrange free towing at a time that works for you, often same day or next day.'],
  ['Get paid', 'Hand over the keys and paperwork and receive payment at pickup.'],
];

export const pages = [
  {
    path: '/',
    type: 'home',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    breadcrumbs: [['Home', '/']],
    priority: '1.0',
  },
  ...cities.map((c) => ({
    path: `/cash-for-cars/${c.slug}`,
    type: 'city',
    slug: c.slug,
    title: `Cash for Scrap & Junk Cars in ${c.seoName ?? `${c.name}, ON`} | Free Towing`,
    description: `We buy scrap, junk and damaged cars in ${c.name === 'the GTA' ? 'the Greater Toronto Area' : `${c.name}, Ontario`}. Free towing, fast cash offers and quick pickup in ${c.areas.slice(0, 3).join(', ')} and nearby. Get your free quote.`,
    breadcrumbs: [['Home', '/'], [`Cash for Cars in ${c.short ?? c.name}`, `/cash-for-cars/${c.slug}`]],
    priority: '0.9',
  })),
  ...servicePages.map((s) => ({
    path: `/${s.slug}`,
    type: 'service',
    slug: s.slug,
    title: `${s.title} | MapleCash4Cars`,
    description: s.description,
    breadcrumbs: [['Home', '/'], [s.name, `/${s.slug}`]],
    priority: '0.8',
  })),
  {
    path: '/guides',
    type: 'hub',
    title: 'Scrap Car Guides for Ontario: Value, Paperwork and Selling | MapleCash4Cars',
    description: 'Plain-English guides on scrap car value, paperwork, plates, liens and selling an old or damaged car in Ontario.',
    breadcrumbs: [['Home', '/'], ['Guides', '/guides']],
    priority: '0.7',
  },
  ...guides.map((g) => ({
    path: `/guides/${g.slug}`,
    type: 'guide',
    slug: g.slug,
    title: g.title,
    description: g.description,
    breadcrumbs: [['Home', '/'], ['Guides', '/guides'], [g.h1, `/guides/${g.slug}`]],
    priority: '0.7',
  })),
  ...staticPages.map((p) => ({
    path: `/${p.slug}`,
    type: 'static',
    slug: p.slug,
    title: p.title,
    description: p.description,
    breadcrumbs: [['Home', '/'], [p.h1, `/${p.slug}`]],
    priority: p.priority,
  })),
];

export const pageByPath = Object.fromEntries(pages.map((p) => [p.path, p]));

const abs = (p) => `${SITE.url}${p === '/' ? '/' : p}`;
const ORG_ID = `${SITE.url}/#organization`;
const BIZ_ID = `${SITE.url}/#business`;

function businessNode() {
  return {
    '@type': ['AutomotiveBusiness', 'LocalBusiness'],
    '@id': BIZ_ID,
    name: SITE.name,
    url: abs('/'),
    description:
      'We buy scrap cars, junk cars, old vehicles, SUVs, trucks and accident-damaged cars in Ontario, Canada, with free towing and fast cash offers.',
    telephone: SITE.phoneE164,
    email: SITE.email,
    image: `${SITE.url}${SITE.ogImage}`,
    logo: `${SITE.url}/favicon.png`,
    priceRange: '$$',
    parentOrganization: { '@id': ORG_ID },
    address: {
      '@type': 'PostalAddress',
      ...(SITE.address ?? {}),
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    areaServed: [
      ...cities.filter((c) => c.type !== 'AdministrativeArea').map((c) => ({ '@type': 'City', name: c.name, containedInPlace: { '@type': 'AdministrativeArea', name: 'Ontario' } })),
      { '@type': 'AdministrativeArea', name: 'Ontario' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: SITE.hours.opens,
      closes: SITE.hours.closes,
    },
    ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
  };
}

// Builds the JSON-LD graph for a page. No ratings or reviews are emitted: add them only when they are real and visible on the page.
export function buildSchema(page) {
  const graph = [
    { '@type': 'Organization', '@id': ORG_ID, name: SITE.name, url: abs('/'), logo: `${SITE.url}/favicon.png`, email: SITE.email, telephone: SITE.phoneE164, ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}) },
    businessNode(),
    {
      '@type': 'BreadcrumbList',
      itemListElement: page.breadcrumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
    },
  ];

  if (page.type === 'home') {
    graph.push({ '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: abs('/'), name: SITE.name, inLanguage: 'en-CA', publisher: { '@id': ORG_ID } });
    graph.push({
      '@type': 'HowTo',
      name: 'How to sell your scrap car for cash in Ontario',
      step: howToSteps.map(([name, text], i) => ({ '@type': 'HowToStep', position: i + 1, name, text })),
    });
  } else if (page.type === 'guide') {
    const guide = guides.find((g) => g.slug === page.slug);
    graph.push({
      '@type': 'Article',
      '@id': `${abs(page.path)}#article`,
      headline: guide.h1,
      description: page.description,
      mainEntityOfPage: abs(page.path),
      datePublished: GUIDE_PUBLISHED,
      dateModified: GUIDE_PUBLISHED,
      inLanguage: 'en-CA',
      image: `${SITE.url}${SITE.ogImage}`,
      author: { '@id': ORG_ID },
      publisher: { '@id': ORG_ID },
    });
    graph.push({
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    });
  } else if (page.type === 'hub' || page.type === 'static') {
    graph.push({
      '@type': page.type === 'hub' ? 'CollectionPage' : page.slug === 'about' ? 'AboutPage' : 'WebPage',
      '@id': `${abs(page.path)}#webpage`,
      url: abs(page.path),
      name: page.title,
      description: page.description,
      inLanguage: 'en-CA',
      isPartOf: { '@id': `${SITE.url}/#website` },
    });
  } else {
    const city = page.type === 'city' ? cities.find((c) => c.slug === page.slug) : null;
    const svc = page.type === 'service' ? servicePages.find((s) => s.slug === page.slug) : null;
    graph.push({
      '@type': 'Service',
      name: city ? `Scrap and junk car buying in ${city.name}` : svc.name,
      serviceType: 'Scrap car buying and removal',
      description: page.description,
      provider: { '@id': BIZ_ID },
      areaServed: city ? { '@type': city.type ?? 'City', name: city.short ?? city.name } : { '@type': 'AdministrativeArea', name: 'Ontario' },
      url: abs(page.path),
      offers: { '@type': 'Offer', description: 'Free towing and a no-obligation cash offer' },
    });
    graph.push({ '@type': 'WebPage', '@id': `${abs(page.path)}#webpage`, url: abs(page.path), name: page.title, inLanguage: 'en-CA', isPartOf: { '@id': `${SITE.url}/#website` }, about: { '@id': BIZ_ID } });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

export const absoluteUrl = abs;
