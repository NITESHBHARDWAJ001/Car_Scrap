import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import { serviceAreas } from '../data/siteContent';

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

              <div className="relative overflow-hidden rounded-[1.7rem] border border-slate-200 bg-gradient-to-br from-white to-brand-sky/50 p-4">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/33/BlankMap-Canada.svg"
                  alt="Map of Canada"
                  className="h-[440px] w-full object-contain"
                  loading="lazy"
                />

                <div className="absolute left-[18%] top-[34%] rounded-full bg-brand-green px-3 py-2 text-xs font-bold text-white shadow-premium">Toronto</div>
                <div className="absolute left-[26%] top-[38%] rounded-full bg-brand-blue px-3 py-2 text-xs font-bold text-white shadow-premium">Hamilton</div>
                <div className="absolute left-[30%] top-[46%] rounded-full bg-brand-navy px-3 py-2 text-xs font-bold text-white shadow-premium">Ottawa</div>
                <div className="absolute right-[16%] top-[34%] rounded-full bg-white px-3 py-2 text-xs font-bold text-brand-navy shadow-premium">Canada Wide</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-2">
              {serviceAreas.map((area) => (
                <div key={area} className="premium-card flex items-center justify-between rounded-[1.5rem] px-5 py-5 transition hover:-translate-y-1 hover:shadow-premium">
                  <span className="text-base font-semibold text-slate-900">{area}</span>
                  <span className="h-3 w-3 rounded-full bg-brand-green" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </AnimatedSection>
  );
}