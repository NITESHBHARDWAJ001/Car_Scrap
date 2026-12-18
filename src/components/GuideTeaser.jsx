import { Link } from 'react-router-dom';
import { guides } from '../data/guides';

export default function GuideTeaser() {
  return (
    <section className="bg-white section-pad" aria-labelledby="guides-heading">
      <div className="section-shell">
        <h2 id="guides-heading" className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Selling a scrap car in Ontario: guides
        </h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-2">
          {guides.map((g) => (
            <li key={g.slug} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <Link to={`/guides/${g.slug}`} className="text-lg font-semibold text-slate-950 hover:text-brand-blue">{g.h1}</Link>
              <p className="mt-2 text-slate-600">{g.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
