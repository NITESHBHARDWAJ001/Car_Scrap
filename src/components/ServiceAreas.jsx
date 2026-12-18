import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import ServiceAreaMap from './LazyServiceAreaMap';
import { Link } from 'react-router-dom';
import { serviceAreas } from '../data/siteContent';
import { cities } from '../data/locations';

export default function ServiceAreas() {
  return (
    <AnimatedSection id="service-areas" className="bg-white" direction="up">
      {() => (
        <div className="section-shell">
          <SectionHeading
            eyebrow="Service Areas"
            title="Serving major cities across Ontario and surrounding regions"
            description="The Canadian market is diverse, so the layout combines a map view with clear local coverage cards to build confidence fast."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="premium-card overflow-hidden rounded-[2rem] p-5">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-blue">Canada Coverage</p>
                  <h3 className="mt-2 text-2xl font-bold text-slate-950">Fast pickup network</h3>
                </div>
                <div className="rounded-full bg-brand-sky px-4 py-2 text-sm font-semibold text-brand-blue">Ontario Focus</div>
              </div>

              <ServiceAreaMap height={440} />
              <p className="mt-3 text-center text-xs font-medium text-slate-400">
                Tap a pin to see coverage details. Scroll normally &mdash; use the +/- controls to zoom the map.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-2">
              {serviceAreas.map((area) => {
                const city = cities.find((c) => c.name === area);
                const card = (
                  <>
                    <span className="text-base font-semibold text-slate-900">{area}</span>
                    <span className="h-3 w-3 rounded-full bg-brand-green" />
                  </>
                );
                const cls = 'premium-card flex items-center justify-between rounded-[1.5rem] px-5 py-5 transition hover:-translate-y-1 hover:shadow-premium';
                return city ? (
                  <Link key={area} to={`/cash-for-cars/${city.slug}`} className={cls} title={`Cash for cars in ${area}`}>{card}</Link>
                ) : (
                  <div key={area} className={cls}>{card}</div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </AnimatedSection>
  );
}