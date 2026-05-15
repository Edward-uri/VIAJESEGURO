import { motion } from 'framer-motion';
import { TrendingUp, Megaphone, BarChart3, Building2 } from 'lucide-react';

const ingresos = [
  {
    icon: Megaphone,
    title: 'Publicidad geolocalizada',
    text: 'Comercios locales —panaderías, farmacias, restaurantes— patrocinan aparición destacada en el mapa del pasajero por una cuota mensual.',
  },
  {
    icon: TrendingUp,
    title: 'Plan premium para conductores',
    text: 'Conductores con alta reputación acceden a un plan opcional con prioridad de asignación en zonas calientes.',
  },
  {
    icon: BarChart3,
    title: 'Reportes a autoridades',
    text: 'Reportes anonimizados sobre flujos de movilidad y horarios pico, útiles para planeación urbana del municipio.',
  },
];

export default function Negocio() {
  return (
    <section id="negocio" className="relative py-24 md:py-32 border-t border-ink/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-20 max-w-3xl"
        >
          <p className="font-mono text-[11px] uppercase tracking-microWide text-flame mb-6">
            04 / Modelo de negocio
          </p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.02] tracking-tightest font-medium text-balance">
            Comisión transparente.
            <br />
            Conductor con <em className="italic font-normal">más ingreso</em>.
          </h2>
        </motion.div>

        {/* Stat principal */}
        <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7"
          >
            <p className="font-mono text-[10.5px] uppercase tracking-microWide text-muted mb-4">
              Fuente principal · Comisión por servicio completado
            </p>
            <div className="flex items-end gap-4 leading-none">
              <span className="font-display font-medium text-[7rem] md:text-[12rem] leading-none tracking-tightest text-flame">
                15<span className="text-ink/70">–</span>18
              </span>
              <span className="font-display text-5xl md:text-7xl mb-3 text-ink/80">%</span>
            </div>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink/70 text-pretty">
              Se descuenta del cobro al pasajero. El conductor recibe el resto neto. Servicios
              cancelados no generan comisión.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="md:col-span-5"
          >
            <div className="bg-ink text-cream rounded-2xl p-7 md:p-8">
              <p className="font-mono text-[10.5px] uppercase tracking-microWide text-cream/50 mb-5">
                Comparativa de comisiones
              </p>
              <ul className="space-y-4">
                <Row label="Uber / DiDi" value="20–25%" mode="bad" />
                <Row label="Plataformas similares" value="22–30%" mode="bad" />
                <Row label="ViajeSeguro" value="15–18%" mode="good" />
              </ul>
              <p className="mt-6 text-[13px] text-cream/55 leading-relaxed">
                Menor comisión = más ingreso neto para el conductor de Suchiapa.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Ingresos secundarios */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-12 bg-ink/30" />
            <p className="font-mono text-[11px] uppercase tracking-microWide text-muted">
              Fuentes de ingreso secundarias
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-5 md:gap-6">
            {ingresos.map((it, i) => {
              const Icon = it.icon;
              return (
                <motion.div
                  key={it.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group bg-cream border border-ink/10 rounded-2xl p-7 transition-all duration-500 hover:border-ink/30 hover:-translate-y-1"
                >
                  <Icon
                    size={22}
                    strokeWidth={1.6}
                    className="text-ink/80 group-hover:text-flame transition-colors mb-6"
                  />
                  <h4 className="font-display text-xl md:text-[1.4rem] leading-snug tracking-tightest mb-3">
                    {it.title}
                  </h4>
                  <p className="text-[14px] leading-relaxed text-ink/70 text-pretty">
                    {it.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Escalabilidad */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 flex flex-wrap items-center gap-3 md:gap-6 border-t border-ink/10 pt-10"
        >
          <Building2 size={20} className="text-jungle" />
          <p className="font-display italic text-lg md:text-xl text-ink/75 max-w-3xl text-pretty">
            Una vez validado en Suchiapa, la arquitectura permite replicar el despliegue a
            Chiapa de Corzo, Berriozábal y Ocozocoautla sin cambios estructurales.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function Row({ label, value, mode }) {
  return (
    <li className="flex items-center justify-between gap-4 border-b border-cream/10 pb-3 last:border-b-0">
      <span className="text-[14px] text-cream/85">{label}</span>
      <span
        className={`font-mono text-sm ${
          mode === 'good' ? 'text-signal' : 'text-cream/60'
        }`}
      >
        {value}
      </span>
    </li>
  );
}
