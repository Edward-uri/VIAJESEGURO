import { motion } from 'framer-motion';
import { Smartphone, Navigation, Radio, Star } from 'lucide-react';

const steps = [
  {
    n: '01',
    icon: Smartphone,
    title: 'Solicita',
    text: 'El pasajero o remitente abre la app, marca origen y destino y elige viaje o envío.',
  },
  {
    n: '02',
    icon: Navigation,
    title: 'Asigna',
    text: 'El sistema empareja con un conductor cercano y aplica tarifa por distancia y tiempo.',
  },
  {
    n: '03',
    icon: Radio,
    title: 'Rastrea',
    text: 'Cada metro del trayecto se monitorea; estados y ubicación quedan registrados.',
  },
  {
    n: '04',
    icon: Star,
    title: 'Califica',
    text: 'Ambas partes se evalúan al cierre y la reputación se enriquece con análisis de lenguaje.',
  },
];

export default function Solucion() {
  return (
    <section id="solucion" className="relative py-24 md:py-32 bg-dust/40 border-t border-ink/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-20 max-w-3xl"
        >
          <p className="font-mono text-[11px] uppercase tracking-microWide text-flame mb-6">
            02 / Solución
          </p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.02] tracking-tightest font-medium text-balance">
            Una app, <em className="italic font-normal">cuatro roles</em>, una sola red ordenada.
          </h2>
          <p className="mt-8 max-w-xl text-[15px] md:text-base text-ink/70 text-pretty">
            Pasajero, conductor, propietario y administrador comparten una misma plataforma con datos consistentes, tarifa transparente y trazabilidad de extremo a extremo.
          </p>
        </motion.div>

        <div className="relative">
          {/* línea conectora */}
          <div className="hidden md:block absolute top-[3.25rem] left-[6%] right-[6%] h-px bg-gradient-to-r from-transparent via-ink/20 to-transparent" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  className="group relative"
                >
                  <div className="relative w-14 h-14 mb-6 grid place-items-center rounded-full bg-cream border border-ink/15 group-hover:bg-ink group-hover:text-cream group-hover:border-ink transition-all duration-500">
                    <Icon size={20} strokeWidth={1.6} />
                    <span className="absolute -top-2 -right-3 font-mono text-[10px] bg-flame text-cream px-1.5 py-0.5 rounded-sm tracking-microWide">
                      {s.n}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl md:text-[1.7rem] leading-tight tracking-tightest mb-3">
                    {s.title}
                  </h3>
                  <p className="text-[14.5px] leading-relaxed text-ink/70 text-pretty">
                    {s.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
