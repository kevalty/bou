"use client";

import { motion } from "framer-motion";
import { artists } from "@/lib/data";

interface ArtistCardProps {
  name: string;
  slug: string;
  image: string;
  genre: string;
  productCount: number;
  href?: string;
}

function ArtistCard({ name, image, genre, productCount }: ArtistCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-lg aspect-[3/4] cursor-pointer">
      {/* Background image */}
      <img
        src={image}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent transition-opacity duration-300 group-hover:opacity-80" />

      {/* Genre badge — top right */}
      <div className="absolute top-3 right-3 z-10">
        <span className="px-2 py-1 bg-black/60 backdrop-blur-sm border border-white/10 rounded text-white/70 text-[10px] tracking-widest uppercase">
          {genre}
        </span>
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
        <p className="text-white/40 text-xs tracking-wider uppercase mb-1">
          {productCount} productos
        </p>
        <h3 className="text-white font-black text-2xl leading-tight mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
          {name}
        </h3>

        {/* Hover CTA */}
        <a
          href="#productos"
          className="inline-flex items-center gap-1 text-[#FF6B00] text-xs font-bold tracking-widest uppercase opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
        >
          VER MERCH →
        </a>
      </div>
    </div>
  );
}

export default function Artists() {
  return (
    <section id="artistas" className="py-20 md:py-32 bg-[#030303]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black text-white mb-3" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
            ARTISTAS x BOU
          </h2>
          <div className="w-16 h-1 bg-[#FF6B00]" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {artists.map((artist, i) => (
            <motion.div
              key={artist.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <ArtistCard
                name={artist.name}
                slug={artist.slug}
                image={artist.image}
                genre={artist.genre}
                productCount={artist.products}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
