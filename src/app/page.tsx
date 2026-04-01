import Navbar from "@/components/shared/Navbar";
import Hero from "@/components/sections/Hero";
import Artists from "@/components/sections/Artists";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import Collection from "@/components/sections/Collection";
import Testimonials from "@/components/sections/Testimonials";
import Shipping from "@/components/sections/Shipping";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Artists />
      <FeaturedProducts />
      <Collection />
      <Testimonials />
      <Shipping />
      <Footer />
    </main>
  );
}
