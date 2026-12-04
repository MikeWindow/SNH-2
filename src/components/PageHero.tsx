import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

type PageHeroProps = {
  label: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  crumb: string;
};

export default function PageHero({ label, title, intro, image, imageAlt, crumb }: PageHeroProps): ReactElement {
  return (
    <section className="relative overflow-hidden bg-forest-950">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 h-full w-full object-cover opacity-25"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-950/80 to-forest-900/40" />
      <div className="container-x relative py-20 sm:py-24 lg:py-28">
        <nav className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-white/60">
          <Link to="/" className="hover:text-gold-300 transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-gold-300">{crumb}</span>
        </nav>
        <p className="section-label mt-6 !text-gold-300">{label}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-bold leading-[1.15] text-white text-balance sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{intro}</p>
      </div>
    </section>
  );
}
