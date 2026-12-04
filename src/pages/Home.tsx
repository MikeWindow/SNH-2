import { Link } from 'react-router-dom';
import {
  Stethoscope,
  Baby,
  FlaskConical,
  BedDouble,
  Pill,
  Phone,
  MapPin,
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
  CalendarCheck,
  Ribbon,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import CtaBand from '@/components/CtaBand';
import {
  SITE,
  DOCTORS,
  SERVICES,
  FACILITIES,
  HERO_IMAGE,
  HERO_IMAGE_ALT,
  ABOUT_IMAGE,
  ABOUT_IMAGE_ALT,
} from '@/data/site';

const serviceIcons = [Stethoscope, Stethoscope, Baby, Baby, Baby, Ribbon, ShieldCheck];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sage-50 via-white to-white">
        <div aria-hidden className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-sage-200/50 blur-3xl" />
        <div aria-hidden className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-gold-200/40 blur-3xl" />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div>
            <Reveal>
              <p className="section-label">Welcome to {SITE.name}</p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.12] text-forest-950 text-balance sm:text-5xl lg:text-[3.4rem]">
                Caring for Ludhiana, like family.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-forest-900/70">
                A trusted nursing home on G T Road offering physician and chest care, complete
                maternity services and women&rsquo;s health — with an in-house laboratory, patient
                wards and a medical store under one roof.
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary">
                  <CalendarCheck className="h-4 w-4" />
                  Book an Appointment
                </Link>
                <Link to="/services" className="btn-outline">
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-semibold text-forest-800">
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gold-600" />
                  {SITE.phones[0]}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-gold-600" />
                  G T Road, Salem Tabri, Ludhiana
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="relative">
            <div className="relative">
              <div aria-hidden className="absolute -inset-4 rounded-[2rem] bg-forest-700/5 rotate-2" />
              <img
                src={HERO_IMAGE}
                alt={HERO_IMAGE_ALT}
                className="relative w-full rounded-[2rem] object-cover shadow-2xl shadow-forest-900/20 aspect-[4/3]"
              />
              <div className="absolute -bottom-6 left-6 right-6 sm:left-8 sm:right-auto rounded-2xl border border-sage-200 bg-white/95 px-6 py-4 shadow-xl shadow-forest-900/10 backdrop-blur">
                <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-gold-700">
                  Two specialities, one roof
                </p>
                <p className="mt-1 text-sm font-semibold text-forest-900">
                  General Medicine &amp; Chest · Obstetrics &amp; Gynaecology
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Value strip */}
      <section className="border-y border-sage-200 bg-sage-50/70">
        <div className="container-x grid gap-8 py-12 sm:grid-cols-3">
          {[
            { icon: HeartHandshake, title: 'Personal Attention', desc: 'Unhurried consultations and care that treats you like family.' },
            { icon: ShieldCheck, title: 'Care You Can Trust', desc: 'Led by an experienced physician and an experienced obstetrician.' },
            { icon: MapPin, title: 'Easy to Reach', desc: 'On G T Road at Salem Tabri, near Amar Sweet, Ludhiana.' },
          ].map((v, i) => (
            <Reveal key={v.title} delay={i * 100}>
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest-700 text-white shadow-md shadow-forest-900/20">
                  <v.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-bold text-forest-950">{v.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-forest-900/65">{v.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* About preview */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative order-2 lg:order-1">
            <img
              src={ABOUT_IMAGE}
              alt={ABOUT_IMAGE_ALT}
              className="w-full rounded-[2rem] object-cover shadow-xl shadow-forest-900/15 aspect-[4/3]"
            />
            <div className="absolute -bottom-6 -right-4 hidden sm:block rounded-2xl bg-gold-500 px-7 py-5 shadow-lg shadow-gold-900/25">
              <p className="font-serif text-2xl font-bold text-forest-950">{SITE.tagline}</p>
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="section-label">About the Nursing Home</p>
              <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-forest-950 text-balance sm:text-4xl">
                A neighbourhood nursing home with a family&rsquo;s heart
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-5 leading-relaxed text-forest-900/70">
                Singla Nursing Home brings together two doctors and two specialities — general
                medicine with chest care, and obstetrics with gynaecology — in a calm, personal
                setting on G T Road, Ludhiana.
              </p>
              <p className="mt-4 leading-relaxed text-forest-900/70">
                From a first consultation to a delivery, a vaccination or a lab test, everything is
                coordinated in one place, so you always know where to go and who will see you.
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {FACILITIES.map((f) => {
                  const icons = [FlaskConical, BedDouble, Pill];
                  const Icon = icons[FACILITIES.indexOf(f)];
                  return (
                    <div key={f.slug} className="flex items-center gap-3 rounded-xl border border-sage-200 bg-white px-4 py-3">
                      <Icon className="h-5 w-5 text-forest-600" />
                      <span className="text-sm font-bold text-forest-900">{f.name}</span>
                    </div>
                  );
                })}
              </div>
              <Link to="/about" className="btn-outline mt-8">
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Doctors */}
      <section className="bg-sage-50/70 py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="section-label section-label-centered justify-center">Our Doctors</p>
            <h2 className="mt-4 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
              Meet the doctors who will care for you
            </h2>
            <p className="mt-4 text-forest-900/65">
              Two experienced specialists, one shared promise: careful diagnosis, honest advice and
              personal attention at every visit.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:mx-auto lg:max-w-4xl">
            {DOCTORS.map((d, i) => (
              <Reveal key={d.slug} delay={i * 120}>
                <article className="card card-hover group overflow-hidden h-full">
                  <div className="overflow-hidden">
                    <img
                      src={d.photo}
                      alt={`Portrait of ${d.name}`}
                      loading="lazy"
                      className="aspect-[4/4.4] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7">
                    <h3 className="font-serif text-2xl font-bold text-forest-950">{d.name}</h3>
                    <p className="mt-1 text-xs font-extrabold uppercase tracking-[0.16em] text-gold-700">
                      {d.qualifications}
                    </p>
                    <p className="mt-3 text-sm font-semibold text-forest-800">{d.roles.join(' · ')}</p>
                    <Link to="/doctors" className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-forest-700 hover:text-forest-900 transition-colors">
                      View profile
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="section-label">Medical Services</p>
              <h2 className="mt-4 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
                Care for every stage of life
              </h2>
            </div>
            <Link to="/services" className="btn-outline">
              All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 6).map((s, i) => {
              const Icon = serviceIcons[i] ?? Stethoscope;
              return (
                <Reveal key={s.slug} delay={(i % 3) * 90}>
                  <article className="card card-hover h-full p-7">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
                      <Icon className="h-6 w-6" />
                    </span>
                    <p className="mt-5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-gold-700">
                      {s.category}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-bold text-forest-950">{s.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-forest-900/65">{s.desc}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
