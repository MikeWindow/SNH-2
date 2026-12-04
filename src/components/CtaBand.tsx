import { Link } from 'react-router-dom';
import { Phone, MapPin, CalendarCheck } from 'lucide-react';
import Reveal from './Reveal';
import { SITE } from '@/data/site';

export default function CtaBand(): React.ReactElement {
  return (
    <section className="relative overflow-hidden bg-forest-900">
      <div
        aria-hidden
        className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-forest-700/40 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-gold-600/20 blur-3xl"
      />
      <div className="container-x relative grid gap-10 py-16 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:py-20">
        <Reveal>
          <p className="section-label !text-gold-300">Visit Us</p>
          <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-white text-balance sm:text-4xl">
            Ready to see a doctor? We are here to help.
          </h2>
          <p className="mt-4 max-w-xl text-white/75 leading-relaxed">
            Book an appointment or simply call the nursing home — our team will guide you to the
            right doctor and answer your questions.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/contact" className="btn-gold">
              <CalendarCheck className="h-4 w-4" />
              Book an Appointment
            </Link>
            <a href={`tel:${SITE.phones[0].replace(/[^+\d]/g, '')}`} className="btn-outline !border-white/40 !text-white hover:!bg-white hover:!text-forest-900">
              <Phone className="h-4 w-4" />
              {SITE.phones[0]}
            </a>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-2xl border border-white/15 bg-white/5 p-7 backdrop-blur">
            <h3 className="font-serif text-xl font-bold text-white">Find Us</h3>
            <div className="mt-4 space-y-4 text-sm text-white/80">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <span>
                  {SITE.address.line1},<br />
                  {SITE.address.line2},<br />
                  {SITE.address.city}
                </span>
              </p>
              <p className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
                <span>
                  {SITE.phones.map((p) => (
                    <a
                      key={p}
                      href={`tel:${p.replace(/[^+\d]/g, '')}`}
                      className="block font-semibold hover:text-gold-300 transition-colors"
                    >
                      {p}
                    </a>
                  ))}
                </span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
