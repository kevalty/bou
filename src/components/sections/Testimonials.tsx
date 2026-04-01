"use client";

import { motion } from "framer-motion";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const col1 = testimonials.slice(0, 3);
  const col2 = testimonials.slice(3, 6);
  const col3 = testimonials.slice(6, 9);

  return (
    <section id="testimonios" className="py-20 md:py-32 bg-[#030303] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black text-white mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            LA COMUNIDAD BOU
          </h2>
          <div className="w-16 h-1 bg-[#FF6B00] mx-auto mb-4" />
          <p className="text-white/40 text-sm md:text-base">
            Lo que dicen quienes visten la escena
          </p>
        </motion.div>

        {/* Columns with fade mask */}
        <div className="relative h-[600px] overflow-hidden">
          {/* Top fade */}
          <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-[#030303] to-transparent z-10 pointer-events-none" />
          {/* Bottom fade */}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#030303] to-transparent z-10 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 h-full">
            <TestimonialsColumn testimonials={col1} duration={18} />
            <TestimonialsColumn testimonials={col2} duration={22} className="hidden md:block" />
            <TestimonialsColumn testimonials={col3} duration={16} className="hidden lg:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
