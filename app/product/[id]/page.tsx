import Navbar from '@/components/Navbar';
import { createClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import { ShoppingBag, Heart, ShieldCheck, Truck } from 'lucide-react';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from('products')
    .select(`
      *,
      categories (
        name
      )
    `)
    .eq('id', id)
    .single();

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#fdfcfb] pt-20">
      <Navbar />
      
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-[3/4] bg-stone-100 overflow-hidden">
              <img 
                src={product.images?.[0]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {product.images?.slice(1).map((img: string, i: number) => (
                <div key={i} className="aspect-square bg-stone-100 overflow-hidden">
                  <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-stone-400 mb-2">
                {product.categories?.name}
              </p>
              <h1 className="text-4xl md:text-5xl font-serif mb-4">{product.name}</h1>
              <p className="text-2xl text-stone-600">${product.price.toLocaleString()}</p>
            </div>

            <p className="text-stone-600 leading-relaxed text-lg">
              {product.description}
            </p>

            <div className="space-y-4 pt-4">
              <button className="w-full bg-stone-900 text-white py-5 text-sm uppercase tracking-widest hover:bg-stone-800 transition-colors flex items-center justify-center gap-3">
                <ShoppingBag className="w-4 h-4" />
                Add to Bag
              </button>
              <button className="w-full border border-stone-200 py-5 text-sm uppercase tracking-widest hover:border-stone-900 transition-colors flex items-center justify-center gap-3">
                <Heart className="w-4 h-4" />
                Add to Wishlist
              </button>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-stone-100">
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-stone-400" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Free Shipping</h4>
                  <p className="text-xs text-stone-500">On all orders over $500</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-stone-400" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest mb-1">Authenticity</h4>
                  <p className="text-xs text-stone-500">100% Handcrafted Luxury</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
