import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const strategyProjects = [
  {
    badge: "SaaS & IA",
    subLabel: "Focus: Operativa & Logística",
    title: "IncubApp",
    desc: "SaaS multi-empresa con IA para plantas de incubación y granjas. Digitalización integral de rondas, órdenes de trabajo, sanidad y ventas en tiempo real.",
    metrics: ["↑ 45% eficiencia", "Tiempo real", "15+ granjas"],
    imageBg: "bg-neutral-200",
    imageUrl: "/incubapp_preview.png",
    link: "https://incubant-app.vercel.app"
  },
  {
    badge: "Operativa & UI",
    subLabel: "Focus: Última Milla & Logística",
    title: "A Tiempo Logística",
    desc: "Diseño de flujo de usuario para repartidores y clientes. Sistema de estados en tiempo real con microinteracciones que reducen la fricción operativa.",
    metrics: ["98% satisfacción", "↑ 2.1x eficiencia", "12 ciudades"],
    imageBg: "bg-neutral-200",
    imageUrl: "/atiempo_preview.png",
    link: "https://atiempo-logistica.vercel.app/"
  },
  {
    badge: "LegalTech & Accesibilidad",
    subLabel: "Focus: Diagnóstico & Protección de Datos",
    title: "PrivacyCheck (Ley 1581)",
    desc: "Plataforma de autodiagnóstico empresarial. Transformación de procesos de cumplimiento normativo complejos en flujos interactivos, intuitivos y accesibles.",
    metrics: ["100% compliance", "Cero fricción", "+50 empresas"],
    imageBg: "bg-neutral-200",
    imageUrl: "/privacycheck_preview.png",
    link: "https://privacycheck-co.vercel.app/"
  }
];

const techProjects = [
  {
    badge: "[front_back_integration]",
    subLabel: "// tech_stack: Next.js + Headless CMS",
    title: "quinto_sabor_ecommerce",
    desc: "Deploy of a high-performance storefront with headless architecture, global state management, and secure payment gateway webhooks.",
    metrics: ["uptime: 99.9%", "lighthouse: 98", "bundle: 42kb"],
    imageBg: "bg-neutral-900 border-b border-green-500/20"
  },
  {
    badge: "[system_architecture]",
    subLabel: "// tech_stack: React Native + Node.js",
    title: "atl_logistics_engine",
    desc: "Real-time geolocation tracking implementation, WebSocket integration for live states, and automated routing algorithm processing.",
    metrics: ["latency: <50ms", "users: 10k+", "api: 1M/day"],
    imageBg: "bg-neutral-900 border-b border-green-500/20"
  },
  {
    badge: "[security_data]",
    subLabel: "// tech_stack: PostgreSQL + RBAC",
    title: "privacy_check_core",
    desc: "Encrypted data pipelines, role-based access control architecture, and automated compliance auditing engine.",
    metrics: ["enc: AES-256", "auth: OAuth2", "db: relational"],
    imageBg: "bg-neutral-900 border-b border-green-500/20"
  }
];

const Portfolio = ({ isTechMode }) => {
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
    <section id="portafolio" className={`py-24 transition-colors duration-700 ${isTechMode ? 'bg-[#050505] font-mono text-neutral-100' : 'bg-neutral-50 font-sans text-neutral-900'}`}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <span className={`text-sm font-semibold tracking-wider uppercase mb-4 block transition-colors duration-300 ${isTechMode ? 'text-green-400' : 'text-neutral-500'}`}>
              CASOS DE ESTUDIO
            </span>
            <h2 className={`text-4xl md:text-5xl tracking-tight transition-colors duration-300 ${isTechMode ? 'text-green-400 font-normal' : 'font-bold'}`}>
              Portafolio selecto
            </h2>
          </div>
          <div>
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 ${isTechMode ? 'bg-green-950/40 text-green-400 border border-green-500/30' : 'bg-white text-neutral-700 shadow-sm border border-neutral-200'}`}>
              {isTechMode ? '[querying: tech_stack]' : 'Mostrando: enfoque estratégico'}
            </span>
          </div>
        </div>

        {/* Grid Area */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {[0, 1, 2].map((index) => {
            const data = isTechMode ? techProjects[index] : strategyProjects[index];

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`group flex flex-col rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 ${isTechMode ? 'bg-[#0a0a0a] border border-green-500/30 hover:shadow-[0_0_20px_rgba(34,197,94,0.15)]' : 'bg-white border border-neutral-200 hover:shadow-xl'}`}
              >
                {/* Image Placeholder */}
                <div className={`relative h-56 w-full ${data.imageBg} transition-colors duration-700 overflow-hidden`}>
                  {data.imageUrl && (
                    <img
                      src={data.imageUrl}
                      alt={data.title}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute top-4 left-4 z-10">
                    <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full backdrop-blur-md transition-colors duration-300 ${isTechMode ? 'bg-black/60 text-green-400 border border-green-500/40' : 'bg-white/90 text-neutral-800'}`}>
                      {data.badge}
                    </span>
                  </div>

                  {/* Decorative elements for tech mode placeholder */}
                  {isTechMode && !data.imageUrl && (
                    <div className="absolute inset-0 opacity-20 bg-[linear-gradient(to_right,#4ade80_1px,transparent_1px),linear-gradient(to_bottom,#4ade80_1px,transparent_1px)] bg-[size:1rem_1rem]"></div>
                  )}
                </div>

                {/* Content Area */}
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-xs font-medium transition-colors duration-700 ${isTechMode ? 'text-neutral-500' : 'text-neutral-500'}`}>
                      {data.subLabel}
                    </span>
                    {data.link ? (
                      <a href={data.link} target="_blank" rel="noopener noreferrer" className="inline-block hover:scale-110 transition-transform">
                        <ArrowUpRight className={`w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${isTechMode ? 'text-green-400 hover:text-green-300' : 'text-neutral-400 hover:text-neutral-900'}`} />
                      </a>
                    ) : (
                      <ArrowUpRight className={`w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${isTechMode ? 'text-green-400' : 'text-neutral-400'}`} />
                    )}
                  </div>

                  <h3 className={`text-2xl mb-4 transition-colors duration-700 ${isTechMode ? 'text-green-400 font-normal' : 'font-bold text-neutral-900'}`}>
                    {data.title}
                  </h3>

                  <p className={`mb-8 flex-grow text-sm leading-relaxed transition-colors duration-700 ${isTechMode ? 'text-neutral-400' : 'text-neutral-600'}`}>
                    {data.desc}
                  </p>

                  {/* Metrics Row */}
                  <div className={`pt-6 border-t flex flex-wrap gap-2 transition-colors duration-700 ${isTechMode ? 'border-neutral-800/50' : 'border-neutral-100'}`}>
                    {data.metrics.map((metric, i) => (
                      <span key={i} className={`text-xs px-2.5 py-1 rounded-md transition-colors duration-700 ${isTechMode ? 'bg-neutral-900 text-green-400/80 border border-neutral-800' : 'bg-neutral-100 text-neutral-600'}`}>
                        {metric}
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

export default Portfolio;
