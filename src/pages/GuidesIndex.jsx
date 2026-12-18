import { Link } from 'react-router-dom';
import SubPageLayout from '../components/SubPageLayout';
import { guides } from '../data/guides';
import { pageByPath } from '../data/seoPages';

export default function GuidesIndex() {
  const page = pageByPath['/guides'];
  return (
    <SubPageLayout breadcrumbs={page.breadcrumbs}>
      <section className="section-shell section-pad">
        <h1 className="max-w-4xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">Scrap car guides for Ontario</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
          Straight answers about what your scrap car is worth, the paperwork you need and how selling works in Ontario.
        </p>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="text-xl font-bold text-slate-950">
                <Link to={`/guides/${g.slug}`} className="hover:text-brand-blue">{g.h1}</Link>
              </h2>
              <p className="mt-3 leading-7 text-slate-600">{g.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </SubPageLayout>
  );
}
