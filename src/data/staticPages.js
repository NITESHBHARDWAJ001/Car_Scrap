// About / legal pages. Plain JS so the build script can read titles + descriptions.
// TODO(owner): add licence/registration numbers, years in business and team details to /about once verified,
// and have the privacy policy and terms reviewed by a qualified professional before relying on them.
export const staticPages = [
  {
    slug: 'about',
    title: 'About MapleCash4Cars | Ontario Scrap and Junk Car Buyers',
    description: 'Who MapleCash4Cars is, how we buy scrap, junk and damaged cars across Ontario, and how we handle pricing, towing and paperwork.',
    h1: 'About MapleCash4Cars',
    priority: '0.6',
    sections: [
      ['What we do', ['MapleCash4Cars buys scrap, junk, old, accident-damaged and non-running cars, SUVs and trucks across Ontario. We give a no-obligation cash offer, arrange free towing, and pay when the vehicle is collected and the paperwork is confirmed.']],
      ['Where we work', ['We serve Toronto, Mississauga, Brampton, Hamilton, Ottawa, London, Waterloo, Kitchener and nearby communities. Each city has its own page with local pickup details.']],
      ['How we price vehicles', ['Offers reflect vehicle weight, current scrap metal prices, make and model, completeness and the condition of valuable parts such as the catalytic converter. We tell you the amount before we send a truck, and we do not deduct towing fees from it.']],
      ['How to reach us', ['Request a free quote using the form on our home page, call the number shown on this site, or email us. Our listed hours are daily, 7:00 AM to 10:00 PM.']],
    ],
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy | MapleCash4Cars',
    description: 'How MapleCash4Cars collects, uses and protects the personal information you share when requesting a quote.',
    h1: 'Privacy Policy',
    priority: '0.3',
    sections: [
      ['Information we collect', ['When you request a quote we collect the details you enter: your name, phone number, email address, city, preferred contact method, and information about your vehicle such as make, model, year, condition and any message you include.']],
      ['How we use it', ['We use this information only to respond to your request, prepare an offer, arrange pickup and payment, and keep a record of the transaction. We do not sell your personal information.']],
      ['Who sees it', ['Your details are visible to our team and to service providers that help us operate, such as hosting, email and spreadsheet tools, and towing partners who need your address to collect the vehicle. They may only use it to provide those services.']],
      ['How long we keep it', ['We keep quote requests and transaction records for as long as needed to provide the service and meet legal and accounting obligations, then delete or anonymize them.']],
      ['Your choices', ['You can ask to see, correct or delete the personal information we hold about you by emailing us. We handle personal information in line with Canada’s federal privacy law, PIPEDA, and applicable Ontario requirements.']],
      ['Cookies and analytics', ['This site does not use advertising cookies. If we add analytics, we will describe them here.']],
      ['Contact', ['For privacy questions, email the address shown in the site footer.']],
    ],
  },
  {
    slug: 'terms',
    title: 'Terms of Service | MapleCash4Cars',
    description: 'The terms that apply when you request a quote or sell a vehicle to MapleCash4Cars.',
    h1: 'Terms of Service',
    priority: '0.3',
    sections: [
      ['Quotes', ['Quotes are estimates based on the information you provide about your vehicle. The final offer may change if the vehicle does not match your description, for example if parts are missing or damage is not disclosed.']],
      ['Ownership and documents', ['You must be the legal owner, or authorised to sell the vehicle, and provide valid proof of ownership and photo ID. You are responsible for telling us about any liens or amounts owing on the vehicle.']],
      ['Pickup and payment', ['We arrange towing at no charge to you within our service area. Payment is made when the vehicle is collected and the paperwork is confirmed.']],
      ['Your responsibilities', ['Remove your personal belongings and licence plates before pickup. In Ontario, plates stay with the owner. You should also cancel or update your insurance after the sale.']],
      ['Limitation of liability', ['To the extent permitted by law, MapleCash4Cars is not liable for indirect or consequential losses arising from use of this website or from a quote that does not proceed.']],
      ['Changes', ['We may update these terms from time to time. The version on this page applies when you request a quote.']],
    ],
  },
];

export const staticBySlug = Object.fromEntries(staticPages.map((p) => [p.slug, p]));
