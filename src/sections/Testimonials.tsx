import { Autoplay, EffectFade } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FiStar } from 'react-icons/fi';
import { SectionHeader } from '../components/SectionHeader';
import { testimonials } from '../data/site';

export function Testimonials() {
  return (
    <section className="py-24">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Client voices"
          title="A calm, premium delivery experience."
          copy="High standards show up in the finished interface and in the way the project feels while it is being built."
        />
        <div className="glass overflow-hidden rounded-lg p-6 md:p-10">
          <Swiper
            modules={[Autoplay, EffectFade]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            autoplay={{ delay: 4200, disableOnInteraction: false }}
            loop
            slidesPerView={1}
          >
            {testimonials.map((item) => (
              <SwiperSlide key={item.name}>
                <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
                  <div>
                    <div className="flex gap-2 text-accent">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <FiStar key={index} fill="currentColor" />
                      ))}
                    </div>
                    <p className="mt-6 text-sm uppercase tracking-[0.24em] text-ink">Verified launch partner</p>
                  </div>
                  <blockquote>
                    <p className="font-display text-2xl font-bold leading-tight tracking-[-0.03em] md:text-4xl">"{item.quote}"</p>
                    <footer className="mt-8 text-sm text-ink">
                      <span className="font-bold text-white">{item.name}</span> · {item.role}
                    </footer>
                  </blockquote>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}