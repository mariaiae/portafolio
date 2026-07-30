import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } },
};

const Hero = ({ isTechMode }) => {
  return (
    <section className={`relative flex flex-col justify-center min-h-[85vh] px-6 py-20 overflow-hidden transition-colors duration-700 ${isTechMode ? 'bg-neutral-950 font-mono text-neutral-100' : 'bg-white font-sans text-neutral-900'}`}>

      {/* Background Pattern for Tech Mode */}
      <AnimatePresence>
        {isTechMode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"
          />
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={isTechMode ? 'tech' : 'strategy'}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="max-w-3xl"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-8">
              <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-300 ${isTechMode ? 'bg-neutral-900/80 text-green-400 border border-green-900/30' : 'bg-neutral-100 text-neutral-700'}`}>
                {isTechMode ? '[status: running_processes]' : 'Estrategia Transmedia • UX'}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 variants={itemVariants} className={`text-5xl md:text-7xl tracking-tight transition-colors duration-300 ${isTechMode ? 'text-green-400 font-normal text-4xl md:text-6xl break-words' : 'font-bold'}`}>
              {isTechMode ? '<Ecosystem\n  status="alive"\n  type="digital"\n/>' : 'Diseñamos ecosistemas digitales vivos'}
            </motion.h1>

            {/* Subtitle */}
            <motion.p variants={itemVariants} className={`mt-6 text-lg md:text-xl leading-relaxed transition-colors duration-300 ${isTechMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
              {isTechMode
                ? '{ transmedia: true, automation: "advanced", conversionRate: "maximized" }'
                : 'Combinamos narrativa transmedia con automatización técnica; construimos productos digitales que no solo atrapan visualmente sino que funcionan, escalan y optimizan procesos'}
            </motion.p>

            {/* Buttons */}
            <motion.div variants={itemVariants} className="mt-10">
              <button
                onClick={() => document.getElementById('portafolio')?.scrollIntoView({ behavior: 'smooth' })}
                className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${isTechMode ? 'bg-transparent text-green-400 hover:bg-green-400/10 hover:shadow-[0_0_15px_rgba(74,222,128,0.2)]' : 'bg-neutral-900 text-white hover:bg-neutral-800 hover:shadow-lg'}`}
              >
                {isTechMode ? '> ./view_portfolio.sh' : 'Ver portafolio'}
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className={`mt-20 pt-8 border-t flex flex-wrap gap-8 md:gap-16 transition-colors duration-700 ${isTechMode ? 'border-neutral-800' : 'border-neutral-200'}`}
        >
          {[
            { value: '12+', label: 'Proyectos entregados' },
            { value: '98%', label: 'Satisfacción de cliente' },
            { value: '3x', label: 'ROI promedio' },
            { value: '4', label: 'Sectores impactados' },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span className={`text-3xl transition-colors duration-700 ${isTechMode ? 'text-green-400 font-normal' : 'text-neutral-900 font-bold'}`}>{stat.value}</span>
              <span className={`text-sm mt-1 transition-colors duration-700 ${isTechMode ? 'text-neutral-500' : 'text-neutral-500'}`}>{stat.label}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
