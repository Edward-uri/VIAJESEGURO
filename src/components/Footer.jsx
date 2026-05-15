import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="relative bg-ink text-cream py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 grid-paper-dark pointer-events-none opacity-50" />
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full bg-flame/[0.07] blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9 }}
        >
          <p className="font-mono text-[11px] uppercase tracking-microWide text-flame mb-8">
            · Cierre
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl leading-[0.98] tracking-tightest font-medium max-w-4xl text-balance">
            Suchiapa se mueve.
            <br />
            <em className="italic font-normal text-flame">Nosotros lo ordenamos.</em>
          </h2>
        </motion.div>

        <div className="mt-20 md:mt-24 grid sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-6 border-t border-cream/15 pt-10">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-microWide text-cream/40 mb-3">
              Proyecto
            </p>
            <p className="font-display text-lg">ViajeSeguro</p>
            <p className="font-mono text-[11px] text-cream/50 mt-1">v0.1 · 2026</p>
          </div>
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-microWide text-cream/40 mb-3">
              Materia
            </p>
            <p className="font-display text-lg">Proyecto Integrador</p>
            <p className="font-mono text-[11px] text-cream/50 mt-1">9° cuatrimestre</p>
          </div>
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-microWide text-cream/40 mb-3">
              Ámbito del piloto
            </p>
            <p className="font-display text-lg">Suchiapa, Chiapas</p>
            <p className="font-mono text-[11px] text-cream/50 mt-1">16.62°N · 93.09°W</p>
          </div>
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-microWide text-cream/40 mb-3">
              Inteligencia
            </p>
            <p className="font-display text-lg">Local y propia</p>
            <p className="font-mono text-[11px] text-cream/50 mt-1">Sin dependencias</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 font-mono text-[10.5px] uppercase tracking-microWide text-cream/40">
          <p>© 2026 ViajeSeguro · Todos los derechos reservados</p>
          <p>Eduardo · Maximiliano · José Antonio</p>
        </div>
      </div>
    </footer>
  );
}
