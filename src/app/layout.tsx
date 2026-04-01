import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BOU Entertainment — Merch Oficial de la Escena Latina",
  description:
    "Merchandising oficial de artistas latinoamericanos. Camisetas, hoodies, vinilos y más. Hecho en Ecuador para el mundo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${bebasNeue.variable} ${dmSans.variable} scroll-smooth`}>
      <body className="bg-[#030303] text-white antialiased font-[family-name:var(--font-dm-sans)]">
        {children}
      </body>
    </html>
  );
}
