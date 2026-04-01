"use client";

import { motion } from "framer-motion";
import { Music2, Send } from "lucide-react";
import { navLinks, artists } from "@/lib/data";

export default function Footer() {
  // TODO: Shopify integration — connect to email service
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <footer className="bg-[#030303] border-t border-white/[0.06] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12"
        >
          {/* Col 1: Logo + description */}
          <div>
            <h3 className="text-4xl font-black text-white mb-4" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
              BOU
            </h3>
            <p className="text-white/40 text-sm leading-relaxed mb-6">
              Merchandising oficial de artistas latinoamericanos. Cultura urbana, identidad ecuatoriana, moda con actitud.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-white/40 hover:text-[#FF6B00] transition-colors">
                {/* Instagram SVG */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" className="text-white/40 hover:text-[#FF6B00] transition-colors">
                {/* TikTok SVG */}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.81a8.18 8.18 0 004.77 1.52V6.88a4.85 4.85 0 01-1-.19z"/>
                </svg>
              </a>
              <a href="#" className="text-white/40 hover:text-[#FF6B00] transition-colors">
                <Music2 size={20} />
              </a>
            </div>
          </div>

          {/* Col 2: Quick links */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5">Navegación</h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/40 text-sm hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Artists */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5">Artistas</h4>
            <ul className="flex flex-col gap-3">
              {artists.slice(0, 6).map((artist) => (
                <li key={artist.slug}>
                  <a href="#artistas" className="text-white/40 text-sm hover:text-white transition-colors">
                    {artist.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="text-white font-bold text-xs tracking-widest uppercase mb-5">Newsletter</h4>
            <p className="text-white/40 text-sm mb-4">
              Entérate primero de los nuevos drops y ediciones limitadas.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 bg-white/[0.05] border border-white/[0.1] rounded px-3 py-2 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#FF6B00]/50 transition-colors"
              />
              <button
                type="submit"
                className="p-2 bg-[#FF6B00] text-white rounded hover:bg-[#FF6B00]/90 transition-colors"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.06] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            © 2026 BOU Entertainment. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            {["Términos", "Privacidad", "Contacto"].map((item) => (
              <a key={item} href="#" className="text-white/20 text-xs hover:text-white/50 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
