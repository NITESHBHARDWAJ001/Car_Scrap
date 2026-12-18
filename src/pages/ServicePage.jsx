import { Link, useParams } from 'react-router-dom';
import SubPageLayout from '../components/SubPageLayout';
import NotFound from './NotFound';
import { serviceBySlug } from '../data/servicePages';
import { cities } from '../data/locations';
import { pageByPath } from '../data/seoPages';
import { SITE } from '../data/site';

export default function ServicePage({ slug: slugProp }) {
  const params = useParams();
  const slug = slugProp ?? params.service;
  const service = serviceBySlug[slug];
  if (!service) return <NotFound />;
  const page = pageByPath[`/${service.slug}`];

  return (
    <SubPageLayout breadcrumbs={page.breadcrumbs}>
      <article className="section-shell section-pad">
        <h1 className="max-w-4xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">{service.h1}</h1>
        <p className="mt-6 max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 text-lg leading-8 text-slate-700 shadow-soft">
          {service.answer} Call <a href={SITE.phoneHref} className="font-semibold text-brand-blue">{SITE.phone}</a> for a free quote.
        </p>
        <div className="mt-12 max-w-3xl space-y-10">
          {service.sections.map(([heading, body]) => (
            <section key={heading}>
              <h2 className="text-2xl font-bold text-slate-950">{heading}</h2>
              <p className="mt-3 leading-8 text-slate-600">{body}</p>
            </section>
          ))}
          <section>
            <h2 className="text-2xl font-bold text-slate-950">Where we buy</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {cities.map((c) => (
                <li key={c.slug}>
                  <Link to={`/cash-for-cars/${c.slug}`} className="block rounded-2xl border border-slate-200 bg-white px-5 py-4 font-semibold text-slate-900 transition hover:border-brand-blue hover:text-brand-blue">
                    Cash for cars in {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </SubPageLayout>
  );
}
