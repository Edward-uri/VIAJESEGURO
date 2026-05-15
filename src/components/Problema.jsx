import { motion } from 'framer-motion';
import { ShieldOff, Coins, PackageX } from 'lucide-react';

const cards = [
  {
    num: '01',
    icon: ShieldOff,
    title: 'Inseguridad',
    text: 'Al subir a un moto-taxi en la calle no hay registro digital del conductor, del vehículo ni de la ruta. Tampoco existe monitoreo en tiempo real ante un incidente.',
    accent: 'flame',
    span: 'md:col-span-5 md:row-span-2',
    offset: '',
  },
  {
    num: '02',
    icon: Coins,
    title: 'Tarifas arbitrarias',
    text: 'El precio se negocia verbalmente. Los pasajeros pagan de más en momentos de urgencia y las disputas son frecuentes entre usuario y conductor.',
    accent: 'jungle',
    span: 'md:col-span-4',
    offset: 'md:mt-12',
  },
  {
    num: '03',
    icon: PackageX,
    title: 'Mensajería informal',
    text: 'Los comercios y habitantes no disponen de un servicio rápido, económico y trazable para envíos pequeños dentro del municipio.',
    accent: 'flame',
    span: 'md:col-span-3',
    offset: 'md:mt-4',
  },
];

export default function Problema() {
  return (
    <section id="problema" className="relative py-24 md:py-32 border-t border-ink/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 max-w-3xl"
        >
          <p className="font-mono text-[11px] uppercase tracking-microWide text-flame mb-6">
            01 / Problema
          </p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.02] tracking-tightest font-medium text-balance">
            El moto-taxi mueve a Suchiapa,
            <br />
            pero opera <em className="italic font-normal">en la informalidad</em>.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-5 md:gap-6">
          {cards.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.article
                key={c.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: i * 0.12 }}
                className={`group relative ${c.span} ${c.offset}`}
              >
                <div className="relative h-full bg-cream border border-ink/10 rounded-2xl p-7 md:p-9 overflow-hidden transition-all duration-500 hover:border-ink/30 hover:-translate-y-1">
                  {/* número decorativo */}
                  <span
                    className={`absolute -top-6 -right-2 font-display text-[10rem] leading-none ${
                      c.accent === 'flame' ? 'text-flame' : 'text-jungle'
                    } opacity-[0.07] select-none pointer-events-none`}
                  >
                    {c.num}
                  </span>

                  <div className="relative flex items-center justify-between mb-10">
                    <span className="font-mono text-[10.5px] uppercase tracking-microWide text-muted">
                      {c.num}
                    </span>
                    <div
                      className={`w-9 h-9 rounded-full grid place-items-center border ${
                        c.accent === 'flame'
                          ? 'border-flame/40 text-flame'
                          : 'border-jungle/40 text-jungle'
                      } group-hover:rotate-[-8deg] transition-transform duration-500`}
                    >
                      <Icon size={16} strokeWidth={1.7} />
                    </div>
                  </div>

                  <h3 className="relative font-display text-2xl md:text-3xl leading-tight tracking-tightest mb-4">
                    {c.title}
                  </h3>
                  <p className="relative text-[15px] leading-relaxed text-ink/70 text-pretty">
                    {c.text}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 md:mt-16 max-w-2xl font-display italic text-xl md:text-2xl leading-snug text-ink/65"
        >
          A esto se suma la <span className="marker-underline not-italic">ausencia de un sistema de reputación</span>: hoy un conductor responsable no se distingue de uno deficiente.
        </motion.p>
      </div>
    </section>
  );
}
