import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const strategyContent = {
  badge: "Mensaje especial",
  heading: (
    <>
      ¿Por qué somos la dupla ideal para <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-teal-400">FIME</span>?
    </>
  ),
  paragraph1: "FIME es mucho más que un festival o una red; es el epicentro de una comunidad creativa que empodera a mujeres artistas y gestoras culturales desde Ibagué para toda Iberoamérica. Un ecosistema tan vivo (Fime Festival, Punto Lila, Red Fimeconecta) requiere una presencia digital que amplifique su voz con sensibilidad y fuerza.",
  paragraph2: "Entendemos que tejer redes culturales exige tanto narrativa transmedia como infraestructura tecnológica sólida. No solo diseñamos plataformas; creamos espacios seguros y expansivos donde el arte y la gestión cultural convergen, impulsados por flujos automatizados que liberan el tiempo de las creadoras.",
  tags: ["Comunidad Creativa", "Gestión Cultural", "Sororidad Digital", "Expansión Iberoamericana"]
};

const techContent = {
  badge: "[status: target_acquired]",
  heading: (
    <>
      if (target === "FIME") &#123; deploy_duo(); &#125;
    </>
  ),
  paragraph1: "// FIME_Network_Architecture\nconst fime = new Ecosystem({\n  location: \"Ibagué\",\n  reach: \"Iberoamérica\",\n  nodes: [\"Festival\", \"Punto Lila\", \"Red Conecta\"]\n});\nfime.require(HighAvailability).require(ScalableDatabase);",
  paragraph2: "// Combining automated pipelines with localized cultural data structures. We build resilient digital infrastructures capable of handling high-traffic event loads and real-time community interactions with zero friction.",
  tags: ["[api: fime-conecta]", "[db: distributed]", "[automation: webhooks]", "[scale: iberoamerica]"]
};

const FimePitch = ({ isTechMode }) => {
  const content = isTechMode ? techContent : strategyContent;

  return (
    <section className={`py-24 md:py-32 overflow-hidden transition-colors duration-700 ${isTechMode ? 'bg-black font-mono text-neutral-100' : 'bg-[#0B0A10] font-sans text-white'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">

          {/* Left Column (Text) */}
          <div className="flex flex-col z-10 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={isTechMode ? 'tech' : 'strategy'}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                {/* Badge */}
                <div className="mb-6">
                  <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium border ${isTechMode ? 'bg-neutral-900/50 text-cyan-400 border-cyan-500/30' : 'bg-purple-900/20 text-purple-200 border-purple-500/30'}`}>
                    {content.badge}
                  </span>
                </div>

                {/* Heading */}
                <h2 className={`text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight ${isTechMode ? 'text-green-400 font-normal tracking-tighter' : 'font-bold'}`}>
                  {content.heading}
                </h2>

                {/* Paragraphs */}
                <div className={`space-y-6 text-lg leading-relaxed ${isTechMode ? 'text-neutral-400 whitespace-pre-wrap' : 'text-neutral-300'}`}>
                  <p>{content.paragraph1}</p>
                  <p>{content.paragraph2}</p>
                </div>

                {/* Tags */}
                <div className="mt-12 flex flex-wrap gap-3">
                  {content.tags.map((tag, index) => (
                    <span
                      key={index}
                      className={`text-xs px-3 py-1.5 rounded-full ${isTechMode ? 'bg-black text-green-500 border border-green-900/50' : 'bg-white/5 text-teal-200/80 border border-teal-500/20'}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column (Visual) */}
          <div className="relative h-[400px] lg:h-[600px] w-full flex items-center justify-center pointer-events-none">
            <AnimatePresence mode="wait">
              {isTechMode ? (
                // Tech Mode Visual: Abstract glowing lines/nodes representing an infrastructure map
                <motion.div
                  key="tech-visual"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  {/* Tech Grid Background */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ff0008_1px,transparent_1px),linear-gradient(to_bottom,#00ff0008_1px,transparent_1px)] bg-[size:2rem_2rem] [mask-image:radial-gradient(ellipse_at_center,black_10%,transparent_70%)]"></div>

                  {/* Rotating tech rings */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    className="relative w-72 h-72 border border-green-500/10 rounded-full flex items-center justify-center"
                  >
                    <div className="absolute w-full h-[1px] bg-green-500/20"></div>
                    <div className="absolute h-full w-[1px] bg-green-500/20"></div>

                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                      className="absolute w-56 h-56 border border-cyan-500/20 border-dashed rounded-full"
                    />

                    <motion.div
                      animate={{ scale: [1, 1.1, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="w-12 h-12 bg-green-500/10 border border-green-400/50 rounded shadow-[0_0_30px_rgba(34,197,94,0.2)] flex items-center justify-center"
                    >
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              ) : (
                // Strategy Mode Visual: Overlapping blurred circles
                <motion.div
                  key="strategy-visual"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  {/* Purple Blob */}
                  <motion.div
                    animate={{
                      x: [0, 40, -20, 0],
                      y: [0, -50, 30, 0],
                      scale: [1, 1.1, 0.9, 1]
                    }}
                    transition={{
                      duration: 18,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute w-72 h-72 md:w-96 md:h-96 bg-purple-600/30 rounded-full blur-[80px] mix-blend-screen transform -translate-x-12 -translate-y-12"
                  />
                  {/* Teal Blob */}
                  <motion.div
                    animate={{
                      x: [0, -40, 30, 0],
                      y: [0, 40, -20, 0],
                      scale: [1, 0.9, 1.1, 1]
                    }}
                    transition={{
                      duration: 22,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="absolute w-72 h-72 md:w-96 md:h-96 bg-teal-500/30 rounded-full blur-[80px] mix-blend-screen transform translate-x-12 translate-y-12"
                  />

                  {/* Core connection subtle dots */}
                  <motion.div
                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute w-3 h-3 bg-white/40 rounded-full backdrop-blur-sm shadow-[0_0_20px_rgba(255,255,255,0.8)]"
                  />
                  <motion.div
                    animate={{ opacity: [0.2, 0.6, 0.2] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute w-2 h-2 bg-purple-300/40 rounded-full transform translate-x-16 -translate-y-10"
                  />
                  <motion.div
                    animate={{ opacity: [0.2, 0.6, 0.2] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute w-2 h-2 bg-teal-300/40 rounded-full transform -translate-x-20 translate-y-16"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FimePitch;
