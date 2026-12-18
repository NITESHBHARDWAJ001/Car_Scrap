// Single source of truth for business details. Plain JS (no JSX/icons) so the build script can import it too.
// TODO(owner): replace the placeholder phone (555 numbers are never real) and add a street address,
// social profile URLs and a Google Business Profile URL. Everything below flows into pages + schema.
export const SITE = {
  url: 'https://www.maplecash4cars.com',
  name: 'MapleCash4Cars',
  phone: '+1 (416) 555-0198',
  phoneHref: 'tel:+14165550198',
  phoneE164: '+1-416-555-0198',
  email: 'quotes@maplecash4cars.com',
  hours: { opens: '07:00', closes: '22:00' },
  region: 'ON',
  country: 'CA',
  // Fill these in when they exist; they are emitted as schema `sameAs` automatically.
  sameAs: [],
  // Only set when a real, verifiable street address exists (needed for a verified Google Business Profile).
  address: null, // { streetAddress, addressLocality, postalCode }
  ogImage: '/og-image.png',
};
