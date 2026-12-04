import { Link } from 'react-router-dom';
import { GraduationCap, Stethoscope, CalendarCheck, ArrowRight } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import CtaBand from '@/components/CtaBand';
import { DOCTORS } from '@/data/site';

export default function Doctors() {
  return (
    <>
      <PageHero
        label="Our Doctors"
        title="Experienced specialists, personally invested in you"
        intro="At Singla Nursing Home you are treated by doctors who know you by name — an experienced general physician and chest specialist, and a dedicated obstetrician and gynaecologist."
        image="https://images.pexels.com/photos/39192382/pexels-photo-39192382.jpeg?auto=compress&cs=tinysrgb&w=1600"
        imageAlt="Doctor and patient in consultation at a clinic"
        crumb="Our Doctors"
      />

      <section className="py-20 lg:py-28">
        <div className="container-x space-y-24">
          {DOCTORS.map((d, idx) => (
            <article
              key={d.slug}
              className={`grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] ${idx % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
            >
              <Reveal>
                <div className="relative">
                  <div
                    aria-hidden
                    className={`absolute -inset-3 rounded-[2rem] bg-gold-200/50 ${idx % 2 === 1 ? 'rotate-2' : '-rotate-2'}`}
                  />
                  <img
                    src={d.photo}
                    alt={`Portrait of ${d.name}`}
                    loading="lazy"
                    className="relative aspect-[4/4.6] w-full rounded-[1.7rem] object-cover shadow-xl shadow-forest-900/15"
                  />
                </div>
              </Reveal>

              <div>
                <Reveal>
                  <p className="section-label">{d.roles.join(' & ')}</p>
                  <h2 className="mt-4 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">{d.name}</h2>
                  <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-forest-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-forest-700">
                    <GraduationCap className="h-4 w-4" />
                    {d.qualifications}
                  </p>
                </Reveal>
                <Reveal delay={100}>
                  <div className="mt-6 space-y-4 leading-relaxed text-forest-900/70">
                    {d.about.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </Reveal>
                <Reveal delay={180}>
                  <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    {d.focus.map((f) => (
                      <div key={f.title} className="rounded-xl border border-sage-200 bg-sage-50/60 p-5">
                        <Stethoscope className="h-5 w-5 text-forest-600" />
                        <h3 className="mt-3 text-sm font-extrabold text-forest-950">{f.title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-forest-900/60">{f.desc}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link to="/contact" className="btn-primary !px-6 !py-3 !text-xs">
                      <CalendarCheck className="h-4 w-4" />
                      Book with {d.prefix} {d.name.replace(/^Dr\.\s*(\(Mrs\.\)\s*)?/, '')}
                    </Link>
                    <Link to="/services" className="btn-outline !px-6 !py-3 !text-xs">
                      Related Services
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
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
