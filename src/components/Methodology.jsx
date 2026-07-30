import React from 'react';
import { motion } from 'framer-motion';
import { 
  CircleDot, 
  AlignLeft, 
  LayoutGrid, 
  Crosshair, 
  Terminal, 
  Database, 
  Code2, 
  GitBranch 
} from 'lucide-react';

const strategyData = [
  {
    title: "Diagnóstico",
    text: "Auditoría de ecosistema digital, análisis de audiencias y mapeo de oportunidades estratégicas en el mercado cultural.",
    icon: CircleDot,
  },
  {
    title: "Arquitectura",
    text: "Diseño de narrativas transmedia, flujos de experiencia de usuario y estrategia integral de contenidos.",
    icon: AlignLeft,
  },
  {
    title: "Desarrollo",
    text: "Prototipado UX/UI, sistemas de diseño coherentes y construcción de identidad digital sólida y escalable.",
    icon: LayoutGrid,
  },
  {
    title: "Automatización",
    text: "Workflows de contenido, CRM cultural y métricas de impacto estratégico medible y continuo.",
    icon: Crosshair,
  }
];

const techData = [
  {
    title: "init_audit()",
    text: "// Analyzing API endpoints, legacy codebases, and data schemas.",
    icon: Terminal,
  },
  {
    title: "build_schema()",
    text: "// Structuring relational databases and backend routing.",
    icon: Database,
  },
  {
    title: "compile_client()",
    text: "// Frontend deployment, state management, and component architecture.",
    icon: Code2,
  },
  {
    title: "deploy_infra()",
    text: "// Serverless functions, webhooks, and CI/CD pipelines.",
    icon: GitBranch,
  }
];

const Methodology = ({ isTechMode }) => {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } 
    }
  };

  return (
    <section id="metodologia" className={`py-24 transition-colors duration-700 ${isTechMode ? 'bg-neutral-950 font-mono text-neutral-100' : 'bg-white font-sans text-neutral-900'}`}>
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div className="max-w-xl">
            <span className={`text-sm font-semibold tracking-wider uppercase mb-4 block transition-colors duration-300 ${isTechMode ? 'text-green-400' : 'text-neutral-500'}`}>
              PROCESO
            </span>
            <h2 className={`text-4xl md:text-5xl tracking-tight transition-colors duration-300 ${isTechMode ? 'text-green-400 font-normal' : 'font-bold'}`}>
              Nuestra metodología
            </h2>
          </div>
          <div className="max-w-md">
            <p className={`text-lg transition-colors duration-300 ${isTechMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
              {isTechMode ? '// 4-stage pipeline for robust, scalable digital architecture deployment.' : 'Cuatro etapas que transforman el diagnóstico en resultados medibles y sostenibles.'}
            </p>
          </div>
        </div>

        {/* Grid Area */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-4 border-l-[0.5px] border-t-[0.5px] border-neutral-800"
        >
          {[0, 1, 2, 3].map((index) => {
            const data = isTechMode ? techData[index] : strategyData[index];
            const Icon = data.icon;
            
            return (
              <motion.div 
                key={index}
                variants={itemVariants}
                className={`p-8 md:p-10 border-r-[0.5px] border-b-[0.5px] border-neutral-800 transition-colors duration-700 flex flex-col h-full ${isTechMode ? 'bg-black hover:bg-neutral-900/80' : 'bg-[#111] hover:bg-[#1a1a1a] text-white'}`}
              >
                <div className={`mb-12 transition-colors duration-700 ${isTechMode ? 'text-green-400' : 'text-neutral-400'}`}>
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                
                <div className="mt-auto">
                  <span className={`text-sm mb-4 block opacity-60 transition-colors duration-700 ${isTechMode ? 'text-green-400' : 'text-neutral-400'}`}>
                    0{index + 1}
                  </span>
                  <h3 className={`text-xl mb-4 transition-colors duration-700 ${isTechMode ? 'text-green-400 font-normal' : 'font-bold text-white'}`}>
                    {data.title}
                  </h3>
                  <p className={`leading-relaxed transition-colors duration-700 ${isTechMode ? 'text-neutral-500 text-sm' : 'text-neutral-400'}`}>
                    {data.text}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default Methodology;
