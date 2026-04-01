export const artists = [
  { name: "Guanaco", slug: "guanaco", genre: "Hip Hop", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80", products: 8 },
  { name: "Miel", slug: "miel", genre: "Indie Pop", image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80", products: 5 },
  { name: "Dieztro", slug: "dieztro", genre: "Rap", image: "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=600&q=80", products: 6 },
  { name: "Verde 70", slug: "verde-70", genre: "Rock Alternativo", image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=600&q=80", products: 7 },
  { name: "SantaMuerte", slug: "santamuerte", genre: "Dark Folk", image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80", products: 4 },
  { name: "Lolabúm", slug: "lolabum", genre: "Electro Cumbia", image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80", products: 5 },
  { name: "Máximo Escaleras", slug: "maximo-escaleras", genre: "Tropical Bass", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&q=80", products: 3 },
  { name: "La Máquina Camaleón", slug: "la-maquina-camaleon", genre: "Psicodelia", image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=600&q=80", products: 6 },
];

export const products = [
  { id: "1", name: "Camiseta Guanaco x BOU", artist: "Guanaco", price: 35, originalPrice: 45, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80", tag: "HOT", category: "Camisetas" },
  { id: "2", name: "Hoodie Dieztro Noir", artist: "Dieztro", price: 65, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80", tag: "NUEVO", category: "Hoodies" },
  { id: "3", name: "Gorra Verde70 Classic", artist: "Verde 70", price: 25, image: "https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=500&q=80", category: "Gorras" },
  { id: "4", name: "Vinilo SantaMuerte LP", artist: "SantaMuerte", price: 50, image: "https://images.unsplash.com/photo-1539375665275-f9de415ef9ac?w=500&q=80", tag: "EDICIÓN LIMITADA", category: "Vinilos" },
  { id: "5", name: "Camiseta La Piel Nro.10", artist: "BOU Colectivo", price: 50, image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=500&q=80", tag: "LA PIEL", category: "Camisetas" },
  { id: "6", name: "Jacket Dieztro x BOU", artist: "Dieztro", price: 80, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80", tag: "PREMIUM", category: "Jackets" },
];

export const testimonials = [
  { text: "La calidad de las camisetas es increíble. Se nota que hay amor por los artistas y por el diseño.", image: "https://randomuser.me/api/portraits/women/1.jpg", name: "María José L.", role: "Fan de Guanaco" },
  { text: "Pedí desde Colombia y llegó perfecto. El empaque es parte de la experiencia.", image: "https://randomuser.me/api/portraits/men/2.jpg", name: "Carlos Andrés M.", role: "Coleccionista" },
  { text: "El hoodie de Dieztro es mi prenda favorita. La tela es gruesa y el diseño único.", image: "https://randomuser.me/api/portraits/women/3.jpg", name: "Valentina R.", role: "Fan de Dieztro" },
  { text: "Me encanta que apoyen la escena local. Cada compra se siente como apoyar el arte.", image: "https://randomuser.me/api/portraits/men/4.jpg", name: "Sebastián P.", role: "Músico independiente" },
  { text: "Los vinilos de SantaMuerte son una joya. Calidad de sonido y arte visual impecable.", image: "https://randomuser.me/api/portraits/women/5.jpg", name: "Andrea C.", role: "DJ & Productora" },
  { text: "Compré la colección La Piel completa. La identidad ecuatoriana en cada pieza es brutal.", image: "https://randomuser.me/api/portraits/men/6.jpg", name: "Diego F.", role: "Diseñador gráfico" },
  { text: "El envío fue rapidísimo y la atención por WhatsApp es de primera.", image: "https://randomuser.me/api/portraits/women/7.jpg", name: "Camila S.", role: "Compradora frecuente" },
  { text: "Las gorras de Verde70 son lo mejor. Diseño minimalista pero con identidad.", image: "https://randomuser.me/api/portraits/men/8.jpg", name: "Mateo G.", role: "Fan de Verde 70" },
  { text: "BOU no es solo merch, es un movimiento cultural. Orgulloso de ser parte.", image: "https://randomuser.me/api/portraits/men/9.jpg", name: "Luis A.", role: "Artista visual" },
];

export const shippingZones = [
  { zone: "Ecuador", time: "2-5 días", icon: "truck" },
  { zone: "Colombia", time: "5-8 días", icon: "plane" },
  { zone: "Latinoamérica", time: "8-15 días", icon: "globe" },
  { zone: "Worldwide", time: "10-20 días", icon: "globe-2" },
];

export const navLinks = [
  { label: "Artistas", href: "#artistas" },
  { label: "Merch", href: "#productos" },
  { label: "La Piel", href: "#coleccion" },
  { label: "Envíos", href: "#envios" },
];
