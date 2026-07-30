import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1] },
  },
};

/* ─── Static card data — both modes always rendered ─────────────────────── */
const cards = [
  {
    strategy: {
      name: 'María Isabel Arias',
      role: 'Lead Estratégica, UX-UI & Frontend',
      desc: 'Especialista en estrategia transmedia y diseño de experiencias. Convierte narrativas en sistemas de diseño coherentes.',
      tags: ['UX Research', 'Transmedia', 'GSAP', 'Storytelling'],
    },
    tech: {
      name: 'user_01_strategy',
      role: '// frontend_transmedia_node',
      desc: 'Executing UX algorithms and compiling interactive narrative structures.',
      tags: ['[ux: active]', '[transmedia: compiled]', '[frontend: deployed]'],
    },
    imageUrl: '/foto_maria.jpg',
    whatsapp: 'https://wa.me/573217970025',
  },
  {
    strategy: {
      name: 'Henry Camilo Taborda',
      role: 'Lead tecnológico, backend & automatización',
      desc: 'Tecnólogo Mecatrónico y estudiante de Ingeniería de Software (7.° semestre), especializado en diseñar e integrar ecosistemas digitales sostenibles: desarrollo web, arquitectura de información y automatización de procesos con IA.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Next.js', 'Firebase', 'Vercel'],
    },
    tech: {
      name: 'user_02_backend',
      role: '// core_automation_node',
      desc: 'Deploying scalable backend services and automated data pipelines.',
      tags: ['[node.js: running]', '[arch: v2.1]', '[automation: online]'],
    },
    imageUrl: '/foto_henry.jpeg',
    whatsapp: 'https://wa.me/573245769748',
  },
];

const Team = ({ isTechMode }) => {
  return (
    <section
      className={`py-24 transition-colors duration-700 ${isTechMode
        ? 'bg-black font-mono text-neutral-100'
        : 'bg-neutral-50 font-sans text-neutral-900'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* ── Header ─────────────────────────────────────────────────────── */}
        <div className="mb-16">
          <span
            className={`text-sm font-semibold tracking-widest uppercase mb-4 block transition-colors duration-500 ${isTechMode ? 'text-green-400' : 'text-neutral-500'
              }`}
          >
            {isTechMode ? '// el_equipo' : 'EL EQUIPO'}
          </span>
          <h2
            className={`text-4xl md:text-5xl tracking-tight transition-colors duration-500 ${isTechMode ? 'text-green-400 font-normal' : 'font-bold text-neutral-900'
              }`}
          >
            {isTechMode ? 'load_team_manifest();' : 'La dupla'}
          </h2>
        </div>

        {/* ── Cards Grid — always in the DOM ─────────────────────────────── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {cards.map((card, index) => {
            const content = isTechMode ? card.tech : card.strategy;

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`rounded-2xl overflow-hidden transition-all duration-700 group ${isTechMode
                  ? 'bg-neutral-900 border border-green-500/30 hover:border-green-400/70 hover:shadow-[0_0_30px_rgba(74,222,128,0.08)]'
                  : 'bg-white border border-neutral-200 hover:border-neutral-300 hover:shadow-xl'
                  }`}
              >
                {/* Image — no gradient / blur overlay */}
                <div className="w-full h-64 overflow-hidden">
                  <img
                    src={card.imageUrl}
                    alt={content.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Card Content */}
                <div className="p-8">
                  {/* Name & Contact */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2 gap-3 sm:gap-2">
                    <h3
                      className={`text-xl transition-colors duration-500 ${isTechMode
                        ? 'text-green-400 font-normal tracking-tight'
                        : 'font-bold text-neutral-900'
                        }`}
                    >
                      {content.name}
                    </h3>
                    {card.whatsapp && (
                      <a 
                        href={card.whatsapp} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium shrink-0 transition-all ${isTechMode ? 'bg-green-500/10 text-green-400 hover:bg-green-500/20 border border-green-500/30 hover:scale-105' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200 border border-neutral-200 hover:scale-105'}`}
                      >
                        <MessageCircle size={14} />
                        <span>Chat WhatsApp</span>
                      </a>
                    )}
                  </div>

                  {/* Role */}
                  <p
                    className={`text-sm mb-5 transition-colors duration-500 ${isTechMode ? 'text-cyan-400' : 'text-neutral-500'
                      }`}
                  >
                    {content.role}
                  </p>

                  {/* Divider */}
                  <div
                    className={`w-10 h-px mb-5 transition-colors duration-500 ${isTechMode ? 'bg-green-500/30' : 'bg-neutral-200'
                      }`}
                  />

                  {/* Description */}
                  <p
                    className={`text-sm leading-relaxed mb-6 transition-colors duration-500 ${isTechMode ? 'text-neutral-400' : 'text-neutral-600'
                      }`}
                  >
                    {content.desc}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {content.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className={`text-xs px-3 py-1 rounded-full transition-colors duration-500 ${isTechMode
                          ? 'bg-black text-green-500 border border-green-900/50'
                          : 'bg-neutral-100 text-neutral-600 border border-neutral-200'
                          }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default Team;
