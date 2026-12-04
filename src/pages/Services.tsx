import { Link } from 'react-router-dom';
import { Check, CalendarCheck } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import CtaBand from '@/components/CtaBand';
import { SERVICES } from '@/data/site';

export default function Services() {
  return (
    <>
      <PageHero
        label="Medical Services"
        title="Complete care, close to home"
        intro="From everyday illness to the birth of your child, our services cover the moments your family needs a doctor most — all coordinated within one nursing home."
        image="https://images.pexels.com/photos/7659869/pexels-photo-7659869.jpeg?auto=compress&cs=tinysrgb&w=1600"
        imageAlt="Doctor consulting a patient with a clipboard"
        crumb="Medical Services"
      />

      <section className="py-20 lg:py-28">
        <div className="container-x space-y-20 lg:space-y-28">
          {SERVICES.map((s, i) => (
            <article
              key={s.slug}
              id={s.slug}
              className="grid scroll-mt-32 items-center gap-12 lg:grid-cols-2"
            >
              <Reveal>
                <div className="relative">
                  <div
                    aria-hidden
                    className={`absolute -inset-3 rounded-[2rem] bg-sage-200/60 ${i % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}
                  />
                  <img
                    src={s.image}
                    alt={s.name}
                    loading="lazy"
                    className="relative aspect-[4/3] w-full rounded-[1.7rem] object-cover shadow-xl shadow-forest-900/15"
                  />
                </div>
              </Reveal>
              <div>
                <Reveal>
                  <p className="section-label">{s.category}</p>
                  <h2 className="mt-4 font-serif text-3xl font-bold text-forest-950 text-balance">
                    {s.name}
                  </h2>
                  <p className="mt-4 leading-relaxed text-forest-900/70">{s.desc}</p>
                </Reveal>
                <Reveal delay={100}>
                  <ul className="mt-6 space-y-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm font-semibold text-forest-900">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="btn-primary mt-8 !px-6 !py-3 !text-xs">
                    <CalendarCheck className="h-4 w-4" />
                    Book for {s.name}
                  </Link>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
