"use client";

import { motion } from "framer-motion";
import HeroGeometric from "@/components/ui/shape-landing-hero";

export default function Hero() {
  return (
    <section id="hero" className="relative">
      <HeroGeometric
        badge="BOU ENTERTAINMENT"
        title1="Viste La Escena"
        title2="Que Suena En Ti"
      />

      {/* CTA Buttons — below the hero shape content */}
      <div className="absolute bottom-12 left-0 right-0 z-20 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <a
            href="#artistas"
            className="px-8 py-3 bg-[#FF6B00] text-white font-bold tracking-widest text-sm hover:bg-[#FF6B00]/90 transition-colors rounded uppercase"
          >
            EXPLORAR ARTISTAS
          </a>
          <a
            href="#productos"
            className="px-8 py-3 border border-white/20 text-white font-bold tracking-widest text-sm hover:border-white/50 hover:bg-white/5 transition-colors rounded uppercase"
          >
            VER COLECCIONES
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-white/20 text-xs tracking-widest uppercase">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent"
        />
      </motion.div>
    </section>
  );
}
