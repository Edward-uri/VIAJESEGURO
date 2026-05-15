import { motion } from 'framer-motion';
import { ArrowDownRight, MapPin } from 'lucide-react';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section id="top" className="relative pt-28 md:pt-32 pb-20 md:pb-32 grain overflow-hidden">
      <div className="absolute inset-0 grid-paper pointer-events-none opacity-70" />
      <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-flame/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-20 w-[20rem] h-[20rem] rounded-full bg-jungle/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-10 md:gap-8 items-center">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="md:col-span-7"
        >
          <motion.div variants={item} className="flex items-center gap-3 mb-8">
            <span className="font-mono text-[10.5px] uppercase tracking-microWide text-muted">
              16.62°N · 93.09°W
            </span>
            <span className="h-px w-12 bg-ink/30" />
            <span className="font-mono text-[10.5px] uppercase tracking-microWide text-flame">
              Proyecto Integrador
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display font-medium text-[2.7rem] sm:text-6xl md:text-[5.2rem] leading-[0.95] tracking-tightest text-balance"
          >
            Moto-taxis con{' '}
            <em className="font-display italic font-normal text-flame">tarifa justa</em>,
            <br className="hidden sm:block" />
            rastreo seguro y{' '}
            <em className="font-display italic font-normal text-jungle">
              reputación
            </em>{' '}
            que se construye con datos.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-base md:text-lg leading-relaxed text-ink/75 text-pretty"
          >
            ViajeSeguro digitaliza el transporte informal de Suchiapa con una plataforma móvil
            que aprende de los propios viajes y reseñas para ofrecer rutas más inteligentes
            y reputación verificable. Sin regateo. Sin tiempos muertos.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#problema"
              className="group inline-flex items-center gap-2 bg-ink text-cream px-6 py-3.5 rounded-full font-medium text-[15px] hover:bg-flame transition-colors duration-300"
            >
              Ver la propuesta
              <ArrowDownRight
                size={18}
                className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
              />
            </a>
            <a
              href="#equipo"
              className="inline-flex items-center gap-2 text-[15px] font-medium text-ink/80 hover:text-ink underline decoration-flame decoration-2 underline-offset-[6px]"
            >
              Conoce al equipo
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[11px] uppercase tracking-microWide text-muted"
          >
            <span>· Categoría Social</span>
            <span>· Inteligencia local</span>
            <span>· Sin dependencias externas</span>
            <span>· 4 roles</span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5 relative"
        >
          <MapaHero />
        </motion.div>
      </div>
    </section>
  );
}

function MapaHero() {
  return (
    <div className="relative aspect-square w-full max-w-md mx-auto">
      <div className="absolute inset-0 rounded-3xl bg-cream border border-ink/10 shadow-[0_30px_60px_-30px_rgba(10,10,10,0.25)] overflow-hidden">
        <svg viewBox="0 0 400 400" className="w-full h-full">
          <defs>
            <radialGradient id="halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FF5C1A" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#FF5C1A" stopOpacity="0" />
            </radialGradient>
            <pattern id="mapgrid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#0A0A0A" strokeWidth="0.4" opacity="0.07" />
            </pattern>
          </defs>

          <rect width="400" height="400" fill="url(#mapgrid)" />

          {/* Isolíneas topográficas de demanda */}
          <g fill="none" stroke="#1A4D3E" strokeWidth="1" opacity="0.35">
            <path d="M 90 290 Q 150 220 230 240 T 360 200" />
            <path d="M 60 270 Q 130 180 230 210 T 380 160" />
            <path d="M 40 240 Q 110 150 230 180 T 390 130" strokeDasharray="3 3" />
          </g>

          {/* Cluster bonito */}
          <g>
            <circle cx="200" cy="200" r="90" fill="url(#halo)" />
            <circle cx="200" cy="200" r="60" fill="none" stroke="#FF5C1A" strokeWidth="1" strokeDasharray="2 4" opacity="0.5" />
          </g>

          {/* Pins secundarios */}
          {[
            { x: 130, y: 170, r: 3 },
            { x: 260, y: 150, r: 3 },
            { x: 290, y: 250, r: 3 },
            { x: 145, y: 270, r: 3 },
            { x: 220, y: 260, r: 3 },
            { x: 175, y: 130, r: 3 },
            { x: 320, y: 180, r: 3 },
            { x: 100, y: 220, r: 3 },
          ].map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#0A0A0A" opacity="0.5" />
          ))}

          {/* Pin principal con halo pulsante */}
          <g>
            <circle cx="200" cy="200" r="14" fill="#FF5C1A" opacity="0.18">
              <animate attributeName="r" values="14;26;14" dur="2.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.4;0;0.4" dur="2.2s" repeatCount="indefinite" />
            </circle>
            <circle cx="200" cy="200" r="7" fill="#FF5C1A" />
            <circle cx="200" cy="200" r="2.5" fill="#F5F1EA" />
          </g>

          {/* Línea de ruta hacia destino */}
          <path
            d="M 200 200 Q 260 230 320 215"
            fill="none"
            stroke="#0A0A0A"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="320" cy="215" r="4" fill="#0A0A0A" />

          {/* Etiquetas mono */}
          <text x="20" y="28" fontFamily="JetBrains Mono" fontSize="9" fill="#0A0A0A" opacity="0.6">
            SUCHIAPA / CENTRO
          </text>
          <text x="20" y="390" fontFamily="JetBrains Mono" fontSize="9" fill="#0A0A0A" opacity="0.5">
            DBSCAN · eps=0.18 · minPts=5
          </text>
          <text x="280" y="28" fontFamily="JetBrains Mono" fontSize="9" fill="#FF5C1A">
            CLUSTER #03
          </text>
        </svg>
      </div>

      {/* Tarjeta flotante */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute -bottom-6 -left-4 sm:-left-8 bg-ink text-cream px-4 py-3 rounded-xl shadow-xl border border-ink"
      >
        <div className="flex items-center gap-2.5">
          <MapPin size={14} className="text-flame" />
          <div>
            <p className="font-mono text-[9.5px] uppercase tracking-microWide text-cream/60">
              Zona caliente · Lun 7–9 am
            </p>
            <p className="font-display text-sm">Mercado municipal</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
