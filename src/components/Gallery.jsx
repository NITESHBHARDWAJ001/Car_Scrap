import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import { galleryItems } from '../data/siteContent';

export default function Gallery() {
  return (
    <AnimatedSection id="gallery" className="bg-white" direction="up">
      {() => (
        <div className="section-shell">
          <SectionHeading
            eyebrow="Gallery"
            title="A visual story of premium service and smooth vehicle removal"
            description="Realistic automotive imagery, soft shadows, and a masonry-style layout help the section feel polished instead of stock-like."
          />

          <div className="mt-12 columns-1 gap-5 space-y-5 md:columns-2 xl:columns-3">
            {galleryItems.map((item, index) => (
              <div
                key={`${item.alt}-${index}`}
                className={`group relative mb-5 overflow-hidden rounded-[1.8rem] border border-slate-200 bg-slate-100 shadow-soft break-inside-avoid ${item.tall ? 'md:aspect-[4/5]' : 'md:aspect-[4/3]'} ${item.wide ? 'xl:aspect-[16/10]' : ''}`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/70 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white/75">MapleCash4Cars</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </AnimatedSection>
  );
}