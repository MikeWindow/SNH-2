import { Link } from 'react-router-dom';
import { HeartPulse, Phone, MapPin, Clock } from 'lucide-react';
import { SITE, NAV_LINKS, DOCTORS } from '@/data/site';

export default function Footer() {
  return (
    <footer className="bg-forest-950 text-white/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 lg:py-20">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-700 text-white">
              <HeartPulse className="h-5 w-5" />
            </span>
            <span className="font-serif text-xl font-bold text-white">Singla Nursing Home</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            A nursing home on G T Road, Ludhiana offering physician and chest care, maternity and
            women&rsquo;s health services, with an in-house laboratory, patient wards and medical store.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.18em] text-gold-300">Quick Links</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-gold-300 transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.18em] text-gold-300">Our Doctors</h3>
          <ul className="mt-5 space-y-4 text-sm">
            {DOCTORS.map((d) => (
              <li key={d.slug}>
                <Link to="/doctors" className="font-semibold text-white hover:text-gold-300 transition-colors">
                  {d.name}
                </Link>
                <p className="text-white/60">{d.qualifications}</p>
                <p className="text-white/60">{d.roles[0]}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-extrabold uppercase tracking-[0.18em] text-gold-300">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <span>
                {SITE.phones.map((p) => (
                  <a
                    key={p}
                    href={`tel:${p.replace(/[^+\d]/g, '')}`}
                    className="block hover:text-gold-300 transition-colors"
                  >
                    {p}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <span>
                {SITE.address.line1},<br />
                {SITE.address.line2},<br />
                {SITE.address.city}
              </span>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" />
              <span>Open daily — please call to confirm consultation timings.</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Singla Nursing Home, Ludhiana. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <HeartPulse className="h-3.5 w-3.5 text-gold-400" />
            {SITE.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
