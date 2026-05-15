import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const links = [
  { href: '#problema', label: 'Problema' },
  { href: '#solucion', label: 'Solución' },
  { href: '#innovacion', label: 'Innovación' },
  { href: '#equipo', label: 'Equipo' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/80 backdrop-blur-md border-b border-ink/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="relative inline-flex">
            <span className="w-2.5 h-2.5 rounded-full bg-flame" />
            <span className="absolute inset-0 w-2.5 h-2.5 rounded-full bg-flame animate-ping opacity-75" />
          </span>
          <span className="font-display text-[1.05rem] font-semibold tracking-tightest">
            ViajeSeguro
          </span>
          <span className="hidden sm:inline font-mono text-[10px] text-muted ml-1 tracking-microWide">
            v0.1
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-xs uppercase tracking-microWide text-ink/70 hover:text-flame transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#problema"
          className="hidden sm:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-microWide text-ink/80 hover:text-ink transition-colors"
        >
          <span className="w-1 h-1 rounded-full bg-jungle" />
          Suchiapa · Chiapas
        </a>
      </div>
    </motion.header>
  );
}
