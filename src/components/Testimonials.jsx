import { Autoplay, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import AnimatedSection from './AnimatedSection';
import SectionHeading from './SectionHeading';
import { testimonials } from '../data/siteContent';

import 'swiper/css';
import 'swiper/css/pagination';

export default function Testimonials() {
  return (
    <AnimatedSection id="testimonials" className="bg-slate-50" direction="up">
      {() => (
        <div className="section-shell">
          <SectionHeading
            eyebrow="Testimonials"
            title="Five-star reviews from Canadian vehicle owners"
            description="The service should feel as dependable as the promise. These testimonials reflect the experience we design for every customer."
            center
          />

          <div className="mt-12">
            <Swiper
              modules={[Autoplay, Pagination]}
              autoplay={{ delay: 4800, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop
              spaceBetween={24}
              breakpoints={{
                0: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1280: { slidesPerView: 3 },
              }}
              className="pb-14"
            >
              {testimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.name}>
                  <motion.article
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="premium-card h-full rounded-[1.8rem] p-6"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="h-16 w-16 rounded-2xl object-cover ring-4 ring-brand-sky"
                        loading="lazy"
                      />
                      <div>
                        <h3 className="text-lg font-bold text-slate-950">{testimonial.name}</h3>
                        <p className="text-sm text-slate-500">{testimonial.location}</p>
                        <p className="text-sm font-semibold text-brand-blue">{testimonial.vehicle}</p>
                      </div>
                    </div>

                    <div className="mt-5 flex gap-1 text-brand-green">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <FaStar key={index} />
                      ))}
                    </div>

                    <p className="mt-4 text-sm leading-7 text-slate-600">{testimonial.quote}</p>
                  </motion.article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </AnimatedSection>
  );
}