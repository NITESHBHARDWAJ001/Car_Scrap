import SubPageLayout from '../components/SubPageLayout';
import NotFound from './NotFound';
import { staticBySlug } from '../data/staticPages';
import { pageByPath } from '../data/seoPages';

export default function StaticPage({ slug }) {
  const item = staticBySlug[slug];
  if (!item) return <NotFound />;
  const page = pageByPath[`/${item.slug}`];
  return (
    <SubPageLayout breadcrumbs={page.breadcrumbs}>
      <article className="section-shell section-pad">
        <h1 className="max-w-4xl text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">{item.h1}</h1>
        <div className="mt-10 max-w-3xl space-y-8">
          {item.sections.map(([heading, paragraphs]) => (
            <section key={heading}>
              <h2 className="text-2xl font-bold text-slate-950">{heading}</h2>
              {paragraphs.map((p) => (
                <p key={p.slice(0, 40)} className="mt-3 leading-8 text-slate-600">{p}</p>
              ))}
            </section>
          ))}
        </div>
      </article>
    </SubPageLayout>
  );
}
