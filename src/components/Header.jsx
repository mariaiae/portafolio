import React from 'react';
import { Hexagon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Header({ isTechMode, handleToggle, hasToggled }) {

  return (
    <header className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side: Logo */}
          <div className="flex items-center space-x-2">
            <Hexagon className="h-6 w-6 text-neutral-900" />
            <span className="font-sans font-bold text-xl tracking-tight text-neutral-900">
              DigitalDuo
            </span>
          </div>

          {/* Center: Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#metodologia" className="text-sm font-medium text-gray-500 hover:text-neutral-900 transition-colors">
              Metodología
            </a>
            <a href="#portafolio" className="text-sm font-medium text-gray-500 hover:text-neutral-900 transition-colors">
              Portafolio
            </a>
            <a href="#equipo" className="text-sm font-medium text-gray-500 hover:text-neutral-900 transition-colors">
              Equipo
            </a>
          </nav>

          {/* Right side: Custom Toggle */}
          <div className="relative flex items-center">
            {!hasToggled && (
              <motion.div
                className="absolute right-full mr-4 whitespace-nowrap flex items-center text-xs text-neutral-300 bg-neutral-900 border border-neutral-700 px-3 py-1.5 rounded-full shadow-lg"
                animate={{ x: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              >
                Ver interfaz limpia →
              </motion.div>
            )}
            <div
              className="relative inline-flex bg-gray-100 rounded-full p-1 cursor-pointer select-none shrink-0"
              onClick={handleToggle}
            >
              <div
                className="absolute top-1 bottom-1 left-1 bg-white rounded-full shadow-sm transition-transform duration-300 ease-in-out"
                style={{
                  width: 'calc(50% - 4px)',
                  transform: isTechMode ? 'translateX(100%)' : 'translateX(0)',
                }}
              />
              <span className={`relative z-10 px-4 py-1 text-xs font-semibold transition-colors duration-300 ${!isTechMode ? 'text-neutral-900' : 'text-gray-500'}`}>
                Strategy
              </span>
              <span className={`relative z-10 px-4 py-1 text-xs font-semibold transition-colors duration-300 ${isTechMode ? 'text-neutral-900' : 'text-gray-500'}`}>
                Tech
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
