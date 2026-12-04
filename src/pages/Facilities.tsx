import { Link } from 'react-router-dom';
import { Check, Phone, CalendarCheck } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import CtaBand from '@/components/CtaBand';
import { FACILITIES, SITE, EXTERIOR_IMAGE } from '@/data/site';

export default function Facilities() {
  return (
    <>
      <PageHero
        label="Hospital Facilities"
        title="Everything your care needs, under one roof"
        intro="Consultations, tests, admissions and medicines — the facilities at Singla Nursing Home are here so your care stays simple and close at hand."
        image={EXTERIOR_IMAGE}
        imageAlt="Modern clinic building exterior"
        crumb="Facilities"
      />

      <section className="py-20 lg:py-28">
        <div className="container-x space-y-20 lg:space-y-28">
          {FACILITIES.map((f, i) => (
            <article
              key={f.slug}
              id={f.slug}
              className="grid scroll-mt-32 items-center gap-12 lg:grid-cols-2"
            >
              <Reveal>
                <div className="relative">
                  <div
                    aria-hidden
                    className={`absolute -inset-3 rounded-[2rem] bg-gold-200/50 ${i % 2 === 0 ? 'rotate-1' : '-rotate-1'}`}
                  />
                  <img
                    src={f.image}
                    alt={f.name}
                    loading="lazy"
                    className="relative aspect-[4/3] w-full rounded-[1.7rem] object-cover shadow-xl shadow-forest-900/15"
                  />
                </div>
              </Reveal>
              <div>
                <Reveal>
                  <p className="section-label">Facility {String(i + 1).padStart(2, '0')}</p>
                  <h2 className="mt-4 font-serif text-3xl font-bold text-forest-950 text-balance">
                    {f.name}
                  </h2>
                  <p className="mt-4 leading-relaxed text-forest-900/70">{f.desc}</p>
                </Reveal>
                <Reveal delay={100}>
                  <ul className="mt-6 space-y-3">
                    {f.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm font-semibold text-forest-900">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest-100 text-forest-700">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Visit info */}
      <section className="bg-sage-50/70 py-16 lg:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <p className="section-label">Visiting</p>
            <h2 className="mt-4 font-serif text-3xl font-bold text-forest-950 text-balance">
              Come by, or call ahead
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-forest-900/70">
              We are located on G T Road at Salem Tabri, near Amar Sweet in Ludhiana. If you are
              planning a visit, a lab test or an admission, a quick call helps us prepare for you.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
              <a href={`tel:${SITE.phones[0].replace(/[^+\d]/g, '')}`} className="btn-primary">
                <Phone className="h-4 w-4" />
                {SITE.phones[0]}
              </a>
              <Link to="/contact" className="btn-outline">
                <CalendarCheck className="h-4 w-4" />
                Book a Visit
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
