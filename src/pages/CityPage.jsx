import { Link, useParams } from 'react-router-dom';
import SubPageLayout from '../components/SubPageLayout';
import NotFound from './NotFound';
import { cityBySlug } from '../data/locations';
import { servicePages } from '../data/servicePages';
import { pageByPath } from '../data/seoPages';
import { SITE } from '../data/site';
import { faqs } from '../data/siteContent';
import { guides } from '../data/guides';

export default function CityPage() {
  const { city: slug } = useParams();
  const city = cityBySlug[slug];
  if (!city) return <NotFound />;
  const page = pageByPath[`/cash-for-cars/${city.slug}`];

  return (
    <SubPageLayout breadcrumbs={page.breadcrumbs}>
      <article className="section-shell section-pad">
        <h1 className="max-w-4xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
          Cash for scrap and junk cars in {city.name === 'the GTA' ? 'the Greater Toronto Area (GTA)' : `${city.name}, Ontario`}
        </h1>
        <p className="mt-6 max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 text-lg leading-8 text-slate-700 shadow-soft">
          <strong>Short answer:</strong> MapleCash4Cars buys scrap, junk, old and accident-damaged cars in {city.name} and across {city.region}. Request a free quote, get a no-obligation cash offer, and we tow the car away for free. Call{' '}
          <a href={SITE.phoneHref} className="font-semibold text-brand-blue">{SITE.phone}</a> or use the form below.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-bold text-slate-950">Selling a car in {city.name}</h2>
              <p className="mt-3 leading-8 text-slate-600">{city.blurb}</p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-slate-950">Neighbourhoods we serve in {city.name}</h2>
              <p className="mt-3 leading-8 text-slate-600">
                We pick up vehicles in {city.areas.slice(0, -1).join(', ')} and {city.areas[city.areas.length - 1]}, as well as surrounding communities. Our drivers know {city.routes}, which helps us schedule pickups quickly.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-slate-950">How selling your car in {city.name} works</h2>
              <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-slate-600">
                <li><strong>Request a quote.</strong> Share the year, make, model and condition.</li>
                <li><strong>Receive your offer.</strong> Most quotes come back in about 15 minutes.</li>
                <li><strong>Schedule free towing.</strong> We pick up the car whether or not it runs.</li>
                <li><strong>Get paid.</strong> Payment happens at pickup once the paperwork is confirmed.</li>
              </ol>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-slate-950">What we buy in {city.name}</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {servicePages.map((s) => (
                  <li key={s.slug}>
                    <Link to={`/${s.slug}`} className="block rounded-2xl border border-slate-200 bg-white px-5 py-4 font-semibold text-slate-900 transition hover:border-brand-blue hover:text-brand-blue">
                      {s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-slate-950">Helpful guides for {city.name} sellers</h2>
              <ul className="mt-4 space-y-2">
                {guides.map((g) => (
                  <li key={g.slug}><Link to={`/guides/${g.slug}`} className="text-brand-blue hover:underline">{g.h1}</Link></li>
                ))}
              </ul>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-slate-950">Frequently asked questions</h2>
              <dl className="mt-4 space-y-5">
                {faqs.map((f) => (
                  <div key={f.question}>
                    <dt className="font-semibold text-slate-900">{f.question}</dt>
                    <dd className="mt-1 leading-7 text-slate-600">{f.answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="text-lg font-bold text-slate-950">Also serving nearby</h2>
              <ul className="mt-3 space-y-2">
                {(city.nearby.length ? city.nearby : ['toronto', 'hamilton']).map((n) => (
                  <li key={n}>
                    <Link to={`/cash-for-cars/${n}`} className="text-brand-blue hover:underline">
                      Cash for cars in {cityBySlug[n].name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </article>
    </SubPageLayout>
  );
}
