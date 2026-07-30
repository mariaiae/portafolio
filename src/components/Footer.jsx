import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Footer = ({ isTechMode }) => {
  return (
    <AnimatePresence mode="wait">
      <motion.footer
        key={isTechMode ? 'tech-footer' : 'strategy-footer'}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className={`py-8 transition-colors duration-700 ${isTechMode
          ? 'bg-black border-t border-neutral-900 font-mono'
          : 'bg-white border-t border-neutral-200 font-sans'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          {isTechMode ? (
            /* ── Tech Mode Layout ── */
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
              <p className="text-green-400 text-sm tracking-tight">
                <span className="text-neutral-600 mr-2">&gt;</span>
                system_exit(0);
                <span className="text-neutral-600 ml-4">
                  {'// © 2025 [Nombre Colectivo] | Transmedia + Automatización | loc: COLOMBIA'}
                </span>
              </p>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-neutral-600 text-xs tracking-widest uppercase">
                  status: online
                </span>
              </div>
            </div>
          ) : (
            /* ── Strategy Mode Layout ── */
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-neutral-500 text-sm text-center md:text-left">
                © 2026 [Nombre Colectivo]{' '}
                <span className="text-neutral-300 mx-1">•</span>{' '}
                Estrategia Transmedia + Automatización{' '}
                <span className="text-neutral-300 mx-1">•</span>{' '}
                Colombia
              </p>
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-1.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                <span className="text-neutral-400 text-xs tracking-widest uppercase">
                  Hecho en Colombia
                </span>
              </motion.div>
            </div>
          )}
        </div>
      </motion.footer>
    </AnimatePresence>
  );
};

export default Footer;
