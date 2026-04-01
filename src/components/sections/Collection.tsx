"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { products } from "@/lib/data";

const lapielProducts = products.filter((p) => p.tag === "LA PIEL" || p.artist === "BOU Colectivo").concat(
  products.filter((p) => p.tag === "PREMIUM").slice(0, 2),
  products.filter((p) => p.tag === "NUEVO").slice(0, 1),
);

export default function Collection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="coleccion" ref={containerRef} className="relative py-20 md:py-32 overflow-hidden">
      {/* Parallax background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-[-10%] bg-cover bg-center"
        // Estadio / crowd image
        // eslint-disable-next-line @next/next/no-img-element
      >
        <img
          src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1600&q=80"
          alt="Estadio"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/80" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#030303] via-transparent to-[#030303]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 text-center">
        {/* Big title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2
            className="text-7xl md:text-[10rem] font-black text-white leading-none mb-4 tracking-tighter"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            LA PIEL
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-2xl mx-auto mb-12">
            Donde la música, el fútbol y la moda se mezclan con actitud ecuatoriana
          </p>
        </motion.div>

        {/* Horizontal scroll cards */}
        <div className="overflow-x-auto scrollbar-hide pb-4">
          <div className="flex gap-4 w-max mx-auto">
            {lapielProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="w-48 md:w-56 flex-shrink-0 bg-black/50 backdrop-blur-sm border border-white/10 rounded-lg overflow-hidden hover:border-[#FF6B00]/40 transition-colors"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3">
                  <p className="text-white text-xs font-semibold truncate mb-1">{product.name}</p>
                  <p className="text-[#FF6B00] text-sm font-bold">${product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10"
        >
          <a
            href="#productos"
            className="inline-flex items-center px-8 py-3 bg-[#FF6B00] text-white font-bold tracking-widest text-sm hover:bg-[#FF6B00]/90 transition-colors rounded uppercase"
          >
            VER COLECCIÓN COMPLETA
          </a>
        </motion.div>
      </div>
    </section>
  );
}
