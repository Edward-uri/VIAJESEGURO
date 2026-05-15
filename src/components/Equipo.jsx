import { motion } from 'framer-motion';

const team = [
  {
    name: 'Eduardo Uriel Chávez Díaz',
    initials: 'EC',
    role: 'Líder · Full-Stack',
    accent: 'flame',
  },
  {
    name: 'Maximiliano Cundapi Muñoa',
    initials: 'MC',
    role: 'Full-Stack',
    accent: 'jungle',
  },
  {
    name: 'José Antonio Rodríguez Flores',
    initials: 'JR',
    role: 'Full-Stack',
    accent: 'ink',
  },
];

export default function Equipo() {
  return (
    <section id="equipo" className="relative py-24 md:py-32 bg-dust/40 border-t border-ink/10">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-20 max-w-3xl"
        >
          <p className="font-mono text-[11px] uppercase tracking-microWide text-flame mb-6">
            05 / Equipo
          </p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.02] tracking-tightest font-medium text-balance">
            Tres <em className="italic font-normal">full-stack</em>. Un objetivo.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6">
          {team.map((m, i) => (
            <motion.article
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="group relative bg-cream border border-ink/10 rounded-2xl p-7 md:p-9 overflow-hidden transition-all duration-500 hover:border-ink/30 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between mb-10">
                <div
                  className={`w-16 h-16 rounded-full grid place-items-center font-display text-2xl font-medium ${
                    m.accent === 'flame'
                      ? 'bg-flame text-cream'
                      : m.accent === 'jungle'
                      ? 'bg-jungle text-cream'
                      : 'bg-ink text-cream'
                  }`}
                >
                  {m.initials}
                </div>
                <span className="font-mono text-[10.5px] uppercase tracking-microWide text-muted">
                  0{i + 1}
                </span>
              </div>
              <h3 className="font-display text-xl md:text-[1.45rem] leading-tight tracking-tightest mb-3 text-pretty">
                {m.name}
              </h3>
              <p className="font-mono text-[11px] uppercase tracking-microWide text-ink/60">
                {m.role}
              </p>

              {i === 0 && (
                <span className="absolute top-7 right-7 inline-flex items-center gap-1.5 bg-flame/10 text-flame font-mono text-[10px] uppercase tracking-microWide px-2 py-1 rounded-full">
                  <span className="w-1 h-1 rounded-full bg-flame" />
                  Líder
                </span>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
