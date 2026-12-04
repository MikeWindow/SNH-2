import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, MapPin, Menu, X, HeartPulse } from 'lucide-react';
import { SITE, NAV_LINKS } from '@/data/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-semibold tracking-wide transition-colors duration-200 ${
      isActive ? 'text-forest-700' : 'text-forest-900/70 hover:text-forest-700'
    }`;

  return (
    <header className="sticky top-0 z-50">
      {/* Top strip */}
      <div className="bg-forest-900 text-white">
        <div className="container-x flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-xs sm:text-[13px]">
          <a href={`tel:${SITE.phones[0].replace(/[^+\d]/g, '')}`} className="inline-flex items-center gap-2 font-semibold hover:text-gold-300 transition-colors">
            <Phone className="h-3.5 w-3.5 text-gold-300" />
            {SITE.phones[0]}
          </a>
          <span className="hidden md:inline-flex items-center gap-2 text-white/85">
            <MapPin className="h-3.5 w-3.5 text-gold-300" />
            {SITE.address.line1}, {SITE.address.city}
          </span>
          <span className="inline-flex items-center gap-2 font-bold text-gold-300 tracking-wide">
            <HeartPulse className="h-3.5 w-3.5" />
            {SITE.tagline}
          </span>
        </div>
      </div>

      {/* Main bar */}
      <div className="bg-white/95 backdrop-blur border-b border-sage-200 shadow-sm">
        <div className="container-x flex h-[72px] items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3" aria-label="Singla Nursing Home home">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-700 text-white shadow-md shadow-forest-900/25">
              <HeartPulse className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block font-serif text-xl font-bold text-forest-900 sm:text-[22px]">
                Singla Nursing Home
              </span>
              <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-gold-700">
                Ludhiana, Punjab
              </span>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-7">
            {NAV_LINKS.slice(0, 6).map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden xl:block">
            <Link to="/contact" className="btn-primary !px-6 !py-2.5 !text-xs">
              Book Appointment
            </Link>
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            className="xl:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-sage-300 text-forest-800 hover:bg-sage-100 transition-colors"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <nav className="xl:hidden border-t border-sage-200 bg-white px-5 pb-6 pt-3 shadow-lg">
            <ul className="flex flex-col divide-y divide-sage-100">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    className={({ isActive }) =>
                      `block py-3 text-[15px] font-semibold ${
                        isActive ? 'text-forest-700' : 'text-forest-900/80'
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn-primary mt-4 w-full">
              Book Appointment
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
