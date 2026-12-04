import { Link } from 'react-router-dom';
import { HeartPulse, CalendarCheck, ShieldCheck, Baby, Ribbon, Stethoscope } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import CtaBand from '@/components/CtaBand';
import { DOCTORS, MATERNITY_HERO, SERVICES } from '@/data/site';

const gynae = SERVICES.find((s) => s.slug === 'obstetrics-gynaecology');
const normal = SERVICES.find((s) => s.slug === 'normal-delivery');
const cSection = SERVICES.find((s) => s.slug === 'caesarean-section');
const infertility = SERVICES.find((s) => s.slug === 'infertility-clinic');

export default function Maternity() {
  return (
    <>
      <PageHero
        label="Maternity & Women's Care"
        title="A gentle start for mothers and babies"
        intro="From your first antenatal visit to delivery and follow-up, Dr. (Mrs.) Anju Singla and our team look after mothers and babies with patient, personal care."
        image={MATERNITY_HERO}
        imageAlt="Healthcare professional performing an ultrasound on a pregnant woman"
        crumb="Maternity & Women's Care"
      />

      {/* Doctor introduction */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="relative">
              <div aria-hidden className="absolute -inset-3 -rotate-2 rounded-[2rem] bg-sage-200/60" />
              <img
                src={DOCTORS[1].photo}
                alt={`Portrait of ${DOCTORS[1].name}`}
                loading="lazy"
                className="relative aspect-[4/4.6] w-full rounded-[1.7rem] object-cover shadow-xl shadow-forest-900/15"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="section-label">Your Specialist</p>
              <h2 className="mt-4 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
                {DOCTORS[1].name}
              </h2>
              <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-forest-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-forest-700">
                <Stethoscope className="h-4 w-4" />
                {DOCTORS[1].qualifications} · Obstetrician &amp; Gynaecologist
              </p>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-6 space-y-5 leading-relaxed text-forest-900/70">
                {DOCTORS[1].about.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={180}>
              <Link to="/contact" className="btn-primary mt-8">
                <CalendarCheck className="h-4 w-4" />
                Book a Consultation
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Journey services */}
      <section className="bg-sage-50/70 py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="section-label section-label-centered justify-center">Our Services</p>
            <h2 className="mt-4 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
              With you through every stage
            </h2>
            <p className="mt-4 text-forest-900/65">
              Whether you are planning a pregnancy, already expecting, or need a women&rsquo;s health
              consultation, our maternity services are here for you.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[
              { icon: Baby, data: normal },
              { icon: ShieldCheck, data: cSection },
              { icon: Ribbon, data: infertility },
              { icon: HeartPulse, data: gynae },
            ].map(({ icon: Icon, data }, i) =>
              data ? (
                <Reveal key={data.slug} delay={(i % 2) * 100}>
                  <article className="card card-hover flex h-full gap-6 overflow-hidden p-6 sm:p-7">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest-700 text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-forest-950">{data.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-forest-900/65">{data.desc}</p>
                    </div>
                  </article>
                </Reveal>
              ) : null
            )}
          </div>
          <Reveal className="mt-12 text-center">
            <Link to="/services" className="btn-outline">
              See All Medical Services
            </Link>
          </Reveal>
        </div>
      </section>

      {/* What to expect */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="section-label section-label-centered justify-center">What to Expect</p>
            <h2 className="mt-4 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
              Care that plans for you
            </h2>
          </Reveal>
          <div className="mx-auto mt-14 max-w-3xl space-y-6">
            {[
              {
                step: '01',
                title: 'First visit & registration',
                desc: 'Meet Dr. (Mrs.) Anju Singla, share your history, and have any needed tests done in our in-house laboratory the same day.',
              },
              {
                step: '02',
                title: 'Antenatal & follow-up visits',
                desc: 'Regular check-ups through pregnancy or treatment, with a doctor who remembers you and tracks your progress personally.',
              },
              {
                step: '03',
                title: 'Delivery & recovery',
                desc: 'Normal delivery or caesarean section in our clean, comfortable wards, with attentive nursing and post-delivery care for mother and baby.',
              },
            ].map((s, i) => (
              <Reveal key={s.step} delay={i * 110}>
                <div className="card flex flex-col gap-4 p-7 sm:flex-row sm:items-start sm:gap-8">
                  <span className="font-serif text-4xl font-bold text-gold-500">{s.step}</span>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-forest-950">{s.title}</h3>
                    <p className="mt-2 leading-relaxed text-forest-900/65">{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
