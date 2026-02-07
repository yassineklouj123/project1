import Navbar from '@/components/Navbar';
import ProductCard from '@/components/ProductCard';
import { createClient } from '@/lib/supabase/server';

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const supabase = await createClient();

  let query = supabase
    .from('products')
    .select(`
      *,
      categories (
        name,
        slug
      )
    `);

  if (category) {
    query = query.filter('categories.slug', 'eq', category);
  }

  const { data: products } = await query;
  const { data: categories } = await supabase.from('categories').select('*');

  return (
    <main className="min-h-screen bg-[#fdfcfb] pt-20">
      <Navbar />
      
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-12">
          <h1 className="text-5xl font-serif mb-8">Shop All</h1>
          
          <div className="flex flex-wrap gap-4">
            <a 
              href="/shop"
              className={`px-6 py-2 text-xs uppercase tracking-widest border ${!category ? 'bg-stone-900 text-white border-stone-900' : 'border-stone-200 hover:border-stone-900'}`}
            >
              All
            </a>
            {categories?.map((cat) => (
              <a 
                key={cat.id}
                href={`/shop?category=${cat.slug}`}
                className={`px-6 py-2 text-xs uppercase tracking-widest border ${category === cat.slug ? 'bg-stone-900 text-white border-stone-900' : 'border-stone-200 hover:border-stone-900'}`}
              >
                {cat.name}
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products?.map((product) => (
            <ProductCard 
              key={product.id} 
              id={product.id}
              name={product.name}
              price={product.price}
              category={product.categories?.name || 'Collection'}
              image={product.images?.[0] || ''}
            />
          ))}
        </div>

        {products?.length === 0 && (
          <div className="text-center py-20">
            <p className="text-stone-500">No products found in this category.</p>
          </div>
        )}
      </section>
    </main>
  );
}
