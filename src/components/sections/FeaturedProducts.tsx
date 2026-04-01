"use client";

import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { products } from "@/lib/data";

interface ProductCardProps {
  id: string;
  name: string;
  artist: string;
  price: number;
  originalPrice?: number;
  image: string;
  tag?: string;
  category: string;
  onAddToCart?: (id: string) => void; // TODO: Shopify integration
}

function ProductCard({ id, name, artist, price, originalPrice, image, tag, onAddToCart }: ProductCardProps) {
  const tagColors: Record<string, string> = {
    "HOT": "bg-[#E63946]",
    "NUEVO": "bg-[#FF6B00]",
    "EDICIÓN LIMITADA": "bg-amber-500",
    "LA PIEL": "bg-white text-black",
    "PREMIUM": "bg-white/10 border border-white/20",
  };

  return (
    <div className="group bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden hover:border-white/[0.12] transition-colors">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {tag && (
          <span className={`absolute top-3 left-3 px-2 py-1 text-[10px] font-bold tracking-widest uppercase rounded ${tagColors[tag] || "bg-[#FF6B00]"} text-white`}>
            {tag}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-white/30 text-xs tracking-widest uppercase mb-1">{artist}</p>
        <h3 className="text-white font-semibold text-sm mb-3 leading-tight">{name}</h3>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-white font-bold text-lg">${price}</span>
            {originalPrice && (
              <span className="text-white/30 text-sm line-through">${originalPrice}</span>
            )}
          </div>

          {/* TODO: Shopify integration — connect onAddToCart to Shopify Buy SDK */}
          <button
            onClick={() => onAddToCart?.(id)}
            className="flex items-center gap-2 px-3 py-2 border border-white/20 text-white/60 hover:border-[#FF6B00] hover:text-[#FF6B00] text-xs font-bold tracking-wider uppercase transition-colors rounded"
          >
            <ShoppingCart size={14} />
            AÑADIR
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProducts() {
  return (
    <section id="productos" className="py-20 md:py-32 bg-[#030303]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-4"
        >
          <h2 className="text-4xl md:text-6xl font-black text-white mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            MERCH DESTACADO
          </h2>
          <div className="w-16 h-1 bg-[#FF6B00] mb-4" />
          <p className="text-white/40 text-sm md:text-base max-w-xl">
            Ediciones que conectan música, moda e identidad
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href="#"
            className="inline-flex items-center px-8 py-3 border border-white/20 text-white/70 hover:border-[#FF6B00] hover:text-[#FF6B00] text-sm font-bold tracking-widest uppercase transition-colors rounded"
          >
            VER TODO EL CATÁLOGO
          </a>
        </motion.div>
      </div>
    </section>
  );
}
