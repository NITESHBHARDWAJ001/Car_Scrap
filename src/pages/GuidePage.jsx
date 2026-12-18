import { Link, useParams } from 'react-router-dom';
import SubPageLayout from '../components/SubPageLayout';
import NotFound from './NotFound';
import { guideBySlug, guides, GUIDE_PUBLISHED } from '../data/guides';
import { pageByPath } from '../data/seoPages';
import { SITE } from '../data/site';

export default function GuidePage({ slug: slugProp }) {
  const params = useParams();
  const guide = guideBySlug[slugProp ?? params.guide];
  if (!guide) return <NotFound />;
  const page = pageByPath[`/guides/${guide.slug}`];
  const related = guide.related.map((s) => guideBySlug[s]).filter(Boolean);

  return (
    <SubPageLayout breadcrumbs={page.breadcrumbs}>
      <article className="section-shell section-pad">
        <h1 className="max-w-4xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">{guide.h1}</h1>
        <p className="mt-3 text-sm text-slate-500">
          By MapleCash4Cars · Published <time dateTime={GUIDE_PUBLISHED}>December 18, 2026</time> · Figures are general guidance, not a quote.
        </p>
        <p className="mt-6 max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 text-lg leading-8 text-slate-700 shadow-soft">
          <strong>Short answer:</strong> {guide.answer}
        </p>

        <div className="mt-12 max-w-3xl space-y-10">
          {guide.sections.map(([heading, paragraphs]) => (
            <section key={heading}>
              <h2 className="text-2xl font-bold text-slate-950">{heading}</h2>
              {paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="mt-3 leading-8 text-slate-600">{p}</p>
              ))}
            </section>
          ))}

          <section>
            <h2 className="text-2xl font-bold text-slate-950">Frequently asked questions</h2>
            <dl className="mt-4 space-y-5">
              {guide.faqs.map(([q, a]) => (
                <div key={q}>
                  <dt className="font-semibold text-slate-900">{q}</dt>
                  <dd className="mt-1 leading-7 text-slate-600">{a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
            <h2 className="text-xl font-bold text-slate-950">Ready to sell your car?</h2>
            <p className="mt-2 text-slate-600">
              Get a free, no-obligation cash offer with free towing in Toronto, Mississauga, Brampton, Hamilton, Ottawa, London, Waterloo and Kitchener. Call{' '}
              <a href={SITE.phoneHref} className="font-semibold text-brand-blue">{SITE.phone}</a> or use the form below.
            </p>
          </section>

          {related.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-slate-950">Related guides</h2>
              <ul className="mt-4 space-y-2">
                {related.map((r) => (
                  <li key={r.slug}><Link to={`/guides/${r.slug}`} className="text-brand-blue hover:underline">{r.h1}</Link></li>
                ))}
                <li><Link to="/guides" className="text-brand-blue hover:underline">All guides</Link></li>
              </ul>
            </section>
          )}
        </div>
      </article>
    </SubPageLayout>
  );
}

export { guides };
