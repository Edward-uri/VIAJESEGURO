import { motion } from 'framer-motion';

export default function Innovacion() {
  return (
    <section
      id="innovacion"
      className="relative py-28 md:py-36 bg-smoke text-cream overflow-hidden"
    >
      <div className="absolute inset-0 grid-paper-dark pointer-events-none opacity-60" />
      <div className="absolute top-20 right-0 w-[30rem] h-[30rem] rounded-full bg-flame/[0.06] blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 max-w-4xl"
        >
          <p className="font-mono text-[11px] uppercase tracking-microWide text-flame mb-6">
            03 / Componente innovador
          </p>
          <h2 className="font-display text-4xl md:text-6xl leading-[1.02] tracking-tightest font-medium text-balance">
            Modelos que aprenden con los{' '}
            <em className="italic font-normal text-signal">propios viajes</em>
            <br />y reseñas.
          </h2>
          <p className="mt-8 max-w-2xl text-[15px] md:text-base text-cream/70 text-pretty">
            Sin dependencias externas. Sin etiquetas manuales. La plataforma se ordena con los
            datos que genera al operar, y cada viaje completado la hace un poco más inteligente.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
          {/* DBSCAN card */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8 }}
            className="relative bg-ink border border-cream/10 rounded-2xl p-7 md:p-10 overflow-hidden"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-[10.5px] uppercase tracking-microWide text-flame">
                · Demanda en tiempo y espacio
              </span>
              <span className="font-mono text-[10.5px] text-cream/40">A</span>
            </div>
            <h3 className="font-display text-3xl md:text-4xl tracking-tightest leading-tight mb-3">
              Zonas calientes
            </h3>
            <p className="text-[14.5px] leading-relaxed text-cream/70 mb-8 max-w-md">
              El sistema agrupa los viajes completados por ubicación y franja horaria para
              detectar dónde y cuándo se concentra la demanda. El conductor deja de circular al
              azar y va directo a la zona correcta.
            </p>

            <ScatterDBSCAN />

            <div className="mt-8 grid grid-cols-2 gap-6 font-mono text-[10.5px] uppercase tracking-microWide">
              <div>
                <p className="text-cream/40">Entrada</p>
                <p className="text-cream/85">lat, lon, hora del viaje</p>
              </div>
              <div>
                <p className="text-cream/40">Salida</p>
                <p className="text-cream/85">zonas y horarios calientes</p>
              </div>
            </div>
          </motion.article>

          {/* LDA card */}
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="relative bg-ink border border-cream/10 rounded-2xl p-7 md:p-10 overflow-hidden"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-[10.5px] uppercase tracking-microWide text-signal">
                · Lectura de reseñas
              </span>
              <span className="font-mono text-[10.5px] text-cream/40">B</span>
            </div>
            <h3 className="font-display text-3xl md:text-4xl tracking-tightest leading-tight mb-3">
              Reputación enriquecida
            </h3>
            <p className="text-[14.5px] leading-relaxed text-cream/70 mb-8 max-w-md">
              Los comentarios se procesan para descubrir patrones y polaridad. El perfil del
              conductor muestra etiquetas reales —puntual, amable, manejo seguro— que van más
              allá del promedio de estrellas.
            </p>

            <TopicBubbles />

            <div className="mt-8 grid grid-cols-2 gap-6 font-mono text-[10.5px] uppercase tracking-microWide">
              <div>
                <p className="text-cream/40">Entrada</p>
                <p className="text-cream/85">comentarios de viajes</p>
              </div>
              <div>
                <p className="text-cream/40">Salida</p>
                <p className="text-cream/85">temas y polaridad</p>
              </div>
            </div>
          </motion.article>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 grid sm:grid-cols-3 gap-6 font-mono text-[11px] uppercase tracking-microWide"
        >
          {[
            ['Aprende solo', 'Sin intervención manual'],
            ['Sin servicios externos', 'Independencia operativa'],
            ['Datos propios', 'Mejora con cada viaje'],
          ].map(([k, v]) => (
            <div key={k} className="flex items-start gap-3 border-t border-cream/15 pt-4">
              <span className="text-flame">+</span>
              <div>
                <p className="text-cream/90">{k}</p>
                <p className="text-cream/45 mt-1 normal-case tracking-normal text-[12px]">
                  {v}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ScatterDBSCAN() {
  // tres clusters predefinidos + ruido
  const c1 = [[60, 90], [70, 110], [88, 96], [55, 120], [78, 130], [95, 115], [68, 80]];
  const c2 = [[200, 60], [215, 78], [230, 65], [245, 88], [218, 95], [205, 110]];
  const c3 = [[260, 200], [275, 220], [295, 210], [285, 235], [310, 200], [268, 245]];
  const noise = [[150, 50], [40, 200], [330, 90], [170, 220], [120, 60], [340, 230]];

  return (
    <div className="relative aspect-[16/9] w-full rounded-xl bg-smoke border border-cream/10 overflow-hidden">
      <svg viewBox="0 0 380 260" className="w-full h-full">
        <defs>
          <pattern id="gd" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F5F1EA" strokeWidth="0.4" opacity="0.06" />
          </pattern>
        </defs>
        <rect width="380" height="260" fill="url(#gd)" />

        {/* hulls aproximados */}
        <path d="M 55 80 L 95 78 L 105 130 L 50 125 Z" fill="#FF5C1A" opacity="0.10" stroke="#FF5C1A" strokeWidth="0.6" strokeDasharray="3 3" />
        <path d="M 198 58 L 250 62 L 248 110 L 200 108 Z" fill="#FFD13E" opacity="0.10" stroke="#FFD13E" strokeWidth="0.6" strokeDasharray="3 3" />
        <path d="M 258 198 L 315 198 L 312 250 L 265 250 Z" fill="#1A4D3E" opacity="0.18" stroke="#1A4D3E" strokeWidth="0.6" strokeDasharray="3 3" />

        {c1.map(([x, y], i) => <circle key={`a${i}`} cx={x} cy={y} r="3.5" fill="#FF5C1A" />)}
        {c2.map(([x, y], i) => <circle key={`b${i}`} cx={x} cy={y} r="3.5" fill="#FFD13E" />)}
        {c3.map(([x, y], i) => <circle key={`c${i}`} cx={x} cy={y} r="3.5" fill="#5CC2A2" />)}
        {noise.map(([x, y], i) => <circle key={`n${i}`} cx={x} cy={y} r="2.5" fill="#F5F1EA" opacity="0.3" />)}

        <text x="56" y="155" fontFamily="JetBrains Mono" fontSize="9" fill="#FF5C1A">cluster_01</text>
        <text x="200" y="135" fontFamily="JetBrains Mono" fontSize="9" fill="#FFD13E">cluster_02</text>
        <text x="262" y="275" fontFamily="JetBrains Mono" fontSize="9" fill="#5CC2A2">cluster_03</text>
        <text x="12" y="20" fontFamily="JetBrains Mono" fontSize="9" fill="#F5F1EA" opacity="0.4">SERVICIOS COMPLETADOS · 30D</text>
      </svg>
    </div>
  );
}

function TopicBubbles() {
  const bubbles = [
    { x: 85, y: 100, r: 36, label: 'amable', color: '#FF5C1A' },
    { x: 175, y: 75, r: 28, label: 'puntual', color: '#FFD13E' },
    { x: 250, y: 110, r: 32, label: 'manejo', color: '#5CC2A2' },
    { x: 130, y: 175, r: 22, label: 'limpio', color: '#FF5C1A' },
    { x: 215, y: 185, r: 26, label: 'casco', color: '#FFD13E' },
    { x: 305, y: 170, r: 18, label: 'brusco', color: '#E0492A' },
    { x: 60, y: 195, r: 14, label: 'tarde', color: '#E0492A' },
  ];

  return (
    <div className="relative aspect-[16/9] w-full rounded-xl bg-smoke border border-cream/10 overflow-hidden">
      <svg viewBox="0 0 380 260" className="w-full h-full">
        <defs>
          <pattern id="gd2" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F5F1EA" strokeWidth="0.4" opacity="0.06" />
          </pattern>
        </defs>
        <rect width="380" height="260" fill="url(#gd2)" />

        {/* líneas sutiles entre temas */}
        <g stroke="#F5F1EA" strokeWidth="0.4" opacity="0.2">
          <line x1="85" y1="100" x2="175" y2="75" />
          <line x1="175" y1="75" x2="250" y2="110" />
          <line x1="130" y1="175" x2="215" y2="185" />
          <line x1="215" y1="185" x2="305" y2="170" />
          <line x1="85" y1="100" x2="130" y2="175" />
        </g>

        {bubbles.map((b) => (
          <g key={b.label}>
            <circle cx={b.x} cy={b.y} r={b.r} fill={b.color} opacity="0.15" />
            <circle cx={b.x} cy={b.y} r={b.r} fill="none" stroke={b.color} strokeWidth="1" />
            <text
              x={b.x}
              y={b.y + 3}
              textAnchor="middle"
              fontFamily="JetBrains Mono"
              fontSize="10"
              fill="#F5F1EA"
              fontWeight="500"
            >
              {b.label}
            </text>
          </g>
        ))}

        <text x="12" y="20" fontFamily="JetBrains Mono" fontSize="9" fill="#F5F1EA" opacity="0.4">TEMAS DESCUBIERTOS · LDA k=7</text>
        <text x="12" y="248" fontFamily="JetBrains Mono" fontSize="9" fill="#FF5C1A">+ positivos</text>
        <text x="100" y="248" fontFamily="JetBrains Mono" fontSize="9" fill="#E0492A">− negativos</text>
      </svg>
    </div>
  );
}
