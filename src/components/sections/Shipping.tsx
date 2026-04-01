"use client";

import { motion } from "framer-motion";
import { Truck, Plane, Globe, Globe2 } from "lucide-react";
import { shippingZones } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  truck: <Truck size={28} />,
  plane: <Plane size={28} />,
  globe: <Globe size={28} />,
  "globe-2": <Globe2 size={28} />,
};

export default function Shipping() {
  return (
    <section id="envios" className="py-20 md:py-32 bg-[#030303]">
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
            ENVÍOS A TODO EL MUNDO
          </h2>
          <div className="w-16 h-1 bg-[#FF6B00] mx-auto" />
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {shippingZones.map((zone, i) => (
            <motion.div
              key={zone.zone}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-6 flex flex-col items-center text-center hover:border-[#FF6B00]/30 hover:bg-white/[0.05] transition-all"
            >
              <div className="text-[#FF6B00] mb-4">
                {iconMap[zone.icon]}
              </div>
              <h3 className="text-white font-bold text-base mb-1">{zone.zone}</h3>
              <p className="text-white/40 text-sm">{zone.time}</p>
            </motion.div>
          ))}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-10 text-center text-white/30 text-sm tracking-wide"
        >
          📦 Envíos worldwide · Rastreo incluido · Empaque premium
        </motion.p>
      </div>
    </section>
  );
}
