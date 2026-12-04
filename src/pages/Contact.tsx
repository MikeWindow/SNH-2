import { Phone, MapPin, Clock, CalendarCheck, Navigation } from 'lucide-react';
import PageHero from '@/components/PageHero';
import Reveal from '@/components/Reveal';
import AppointmentForm from '@/components/AppointmentForm';
import { SITE, CONTACT_IMAGE } from '@/data/site';

export default function Contact() {
  return (
    <>
      <PageHero
        label="Contact & Appointment"
        title="Book your visit — we will call you back"
        intro="Request an appointment online, or simply call the nursing home. Our team will confirm your time and answer any questions before you arrive."
        image={CONTACT_IMAGE}
        imageAlt="Medical professional discussing health with a patient"
        crumb="Contact & Appointment"
      />

      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          {/* Info column */}
          <div className="space-y-6">
            <Reveal>
              <div className="card p-8">
                <p className="section-label">Contact Details</p>
                <h2 className="mt-4 font-serif text-2xl font-bold text-forest-950">
                  Talk to us directly
                </h2>
                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-700 text-white">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-bold text-forest-950">Phone</p>
                      {SITE.phones.map((p) => (
                        <a
                          key={p}
                          href={`tel:${p.replace(/[^+\d]/g, '')}`}
                          className="block font-semibold text-forest-700 hover:text-forest-900"
                        >
                          {p}
                        </a>
                      ))}
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-700 text-white">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-bold text-forest-950">Address</p>
                      <p className="text-forest-900/70">
                        {SITE.address.line1},<br />
                        {SITE.address.line2},<br />
                        {SITE.address.city}
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-700 text-white">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-bold text-forest-950">Consultation Hours</p>
                      <p className="text-forest-900/70">
                        Open daily — please call to confirm consultation timings for each doctor.
                      </p>
                    </div>
                  </li>
                </ul>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    'Singla Nursing Home, G T Road, Salem Tabri, Ludhiana 141008'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline mt-7 w-full !px-5 !py-3 !text-xs"
                >
                  <Navigation className="h-4 w-4" />
                  Get Directions
                </a>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="overflow-hidden rounded-2xl border border-sage-200">
                <iframe
                  title="Map — Singla Nursing Home, Ludhiana"
                  src="https://www.google.com/maps?q=Singla%20Nursing%20Home%20G%20T%20Road%20Salem%20Tabri%20Ludhiana%20141008&output=embed"
                  className="h-72 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>

          {/* Form column */}
          <Reveal delay={80}>
            <div className="card p-8 shadow-lg shadow-forest-900/5 sm:p-10">
              <div className="mb-8 flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold-500 text-forest-950">
                  <CalendarCheck className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-serif text-2xl font-bold text-forest-950">
                    Book an Appointment
                  </h2>
                  <p className="mt-1 text-sm text-forest-900/60">
                    Fill in the form and we will call you back to confirm.
                  </p>
                </div>
              </div>
              <AppointmentForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
