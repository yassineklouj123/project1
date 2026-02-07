import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';

const featuredProducts = [
  {
    id: '1',
    name: 'The Aurelia Tote',
    price: 1250,
    category: 'Limited Edition',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1935&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Luna Mini Clutch',
    price: 850,
    category: 'Signature',
    image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=1974&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Seraphina Shoulder Bag',
    price: 1100,
    category: 'New Arrival',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=2069&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Bianca Bucket Bag',
    price: 950,
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1566150905458-1bf1fd113f0d?q=80&w=2070&auto=format&fit=crop'
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fdfcfb]">
      <Navbar />
      <Hero />
      
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <span className="uppercase tracking-[0.2em] text-xs text-stone-400 mb-4 block">Curated Selection</span>
            <h2 className="text-4xl md:text-5xl font-serif">The Collection</h2>
          </div>
          <button className="text-sm uppercase tracking-widest border-b border-stone-900 pb-1 hover:text-stone-500 hover:border-stone-500 transition-all">
            View All Products
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      <section className="bg-stone-50 py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1622519407650-3df9883f76a5?q=80&w=1964&auto=format&fit=crop" 
              alt="Craftsmanship" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-8">
            <span className="uppercase tracking-[0.2em] text-xs text-stone-400 block">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif leading-tight">Artistry in Every Stitch</h2>
            <p className="text-stone-600 leading-relaxed text-lg">
              Maison Crochet was born from a passion for preserving traditional craftsmanship while embracing modern luxury. Each piece is meticulously hand-crocheted by master artisans, taking up to 40 hours to complete.
            </p>
            <p className="text-stone-600 leading-relaxed text-lg">
              We use only the finest sustainable materials, ensuring that every bag is not just an accessory, but a timeless heirloom.
            </p>
            <button className="px-10 py-4 bg-stone-900 text-white text-sm uppercase tracking-widest hover:bg-stone-800 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-white border-t border-stone-100 py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-serif mb-6">MAISON CROCHET</h2>
            <p className="text-stone-500 max-w-sm mb-8">
              Elevating the art of crochet to the pinnacle of luxury fashion. Handcrafted with love, designed for eternity.
            </p>
          </div>
          <div>
            <h4 className="uppercase tracking-widest text-xs font-bold mb-6">Shop</h4>
            <ul className="space-y-4 text-sm text-stone-500">
              <li><Link href="/shop" className="hover:text-stone-900">All Collections</Link></li>
              <li><Link href="/shop" className="hover:text-stone-900">Limited Editions</Link></li>
              <li><Link href="/shop" className="hover:text-stone-900">New Arrivals</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="uppercase tracking-widest text-xs font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-stone-500">
              <li><Link href="/contact" className="hover:text-stone-900">Contact Us</Link></li>
              <li><Link href="/shipping" className="hover:text-stone-900">Shipping & Returns</Link></li>
              <li><Link href="/faq" className="hover:text-stone-900">FAQs</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-stone-100 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-xs text-stone-400">© 2024 Maison Crochet. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-stone-400 uppercase tracking-widest">
            <Link href="/privacy" className="hover:text-stone-900">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-stone-900">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
