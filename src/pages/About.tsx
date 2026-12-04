import { Link } from 'react-router-dom';
import { HeartPulse, FlaskConical, BedDouble, Pill, ArrowRight, Phone } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import CtaBand from '@/components/CtaBand';
import { SITE, DOCTORS, ABOUT_IMAGE, ABOUT_IMAGE_ALT } from '@/data/site';

export default function About() {
  return (
    <>
      <PageHero
        label="About Us"
        title="Care built around the patient, not the paperwork"
        intro="Singla Nursing Home is a family-run nursing home on G T Road, Ludhiana — small enough to know your name, complete enough to manage consultations, deliveries, tests and admissions under one roof."
        image="https://images.pexels.com/photos/6129444/pexels-photo-6129444.jpeg?auto=compress&cs=tinysrgb&w=1600"
        imageAlt="Doctor discussing health records with a patient"
        crumb="About Us"
      />

      {/* Story */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="section-label">Our Story</p>
              <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-forest-950 text-balance sm:text-4xl">
                Two specialities, one shared standard of care
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-6 space-y-5 leading-relaxed text-forest-900/70">
                <p>
                  Singla Nursing Home was built around a simple idea: that good healthcare begins
                  with a doctor who has the time to listen. Here, consultations are unhurried,
                  questions are welcome, and follow-up is personal — because the same faces care for
                  you at every visit.
                </p>
                <p>
                  Dr. Sham Sunder leads general medicine and chest care, while Dr. (Mrs.) Anju
                  Singla leads obstetrics and gynaecology. Together they cover the two needs families
                  bring through our doors most often — everyday illness and the journey to starting
                  or growing a family.
                </p>
                <p>
                  The nursing home is located on G T Road at Salem Tabri, near Amar Sweet, and is
                  supported by an in-house laboratory, patient wards for indoor admissions, and a
                  medical store on the premises.
                </p>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/doctors" className="btn-primary">
                  Meet Our Doctors
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href={`tel:${SITE.phones[0].replace(/[^+\d]/g, '')}`} className="btn-outline">
                  <Phone className="h-4 w-4" />
                  Call {SITE.phones[0]}
                </a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <img
              src={ABOUT_IMAGE}
              alt={ABOUT_IMAGE_ALT}
              className="w-full rounded-[2rem] object-cover shadow-xl shadow-forest-900/15 aspect-[4/3]"
            />
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="bg-sage-50/70 py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="section-label section-label-centered justify-center">What Guides Us</p>
            <h2 className="mt-4 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
              The values behind every visit
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: HeartPulse,
                title: 'Listening First',
                desc: 'Every consultation starts with hearing your story — your symptoms, your worries and your questions — before any test or prescription.',
              },
              {
                icon: HeartPulse,
                title: 'Honest Advice',
                desc: 'We recommend only what your condition needs, explain it plainly, and never push a procedure that isn\u2019t required.',
              },
              {
                icon: HeartPulse,
                title: 'Continuity of Care',
                desc: 'From the first visit to follow-ups, deliveries and recovery, the same doctors stay with you through the whole journey.',
              },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 110}>
                <article className="card card-hover h-full p-8 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-forest-700 text-white shadow-md shadow-forest-900/20">
                    <v.icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-bold text-forest-950">{v.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-forest-900/65">{v.desc}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors strip */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="section-label section-label-centered justify-center">Our Team</p>
            <h2 className="mt-4 font-serif text-3xl font-bold text-forest-950 sm:text-4xl">
              The doctors behind the nursing home
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:mx-auto lg:max-w-4xl">
            {DOCTORS.map((d, i) => (
              <Reveal key={d.slug} delay={i * 120}>
                <article className="card card-hover flex h-full items-center gap-6 p-6 sm:p-7">
                  <img
                    src={d.photo}
                    alt={`Portrait of ${d.name}`}
                    loading="lazy"
                    className="h-28 w-24 shrink-0 rounded-xl object-cover sm:h-36 sm:w-32"
                  />
                  <div>
                    <h3 className="font-serif text-xl font-bold text-forest-950">{d.name}</h3>
                    <p className="mt-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-gold-700">
                      {d.qualifications}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-forest-800">{d.roles.join(' · ')}</p>
                    <Link to="/doctors" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-forest-700 hover:text-forest-900">
                      View profile
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities strip */}
      <section className="bg-forest-950 py-16">
        <div className="container-x">
          <Reveal className="mx-auto max-w-xl text-center">
            <p className="section-label section-label-centered justify-center !text-gold-300">On the Premises</p>
            <h2 className="mt-4 font-serif text-3xl font-bold text-white">Everything close at hand</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              { icon: FlaskConical, label: 'In-house Laboratory' },
              { icon: BedDouble, label: 'Patient Wards / Indoor Facility' },
              { icon: Pill, label: 'Medical Store' },
            ].map((f, i) => (
              <Reveal key={f.label} delay={i * 100}>
                <Link to="/facilities" className="flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-6 py-6 text-white transition-colors hover:bg-white/10">
                  <f.icon className="h-5 w-5 text-gold-300" />
                  <span className="text-sm font-bold">{f.label}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
