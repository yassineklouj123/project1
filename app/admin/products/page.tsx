import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { Plus, Edit } from 'lucide-react';
import DeleteButton from './DeleteButton';

export default async function AdminProductsPage() {
  const supabase = await createClient();
  const { data: products } = await supabase
    .from('products')
    .select(`
      *,
      categories (
        name
      )
    `)
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-serif">Products</h1>
          <p className="text-stone-500 text-sm">Manage your product catalog</p>
        </div>
        <Link 
          href="/admin/products/new" 
          className="bg-stone-900 text-white px-6 py-3 text-sm uppercase tracking-widest flex items-center gap-2 hover:bg-stone-800 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </Link>
      </div>

      <div className="bg-white border border-stone-200 overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-stone-50 border-b border-stone-200">
              <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold">Product</th>
              <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold">Category</th>
              <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold">Price</th>
              <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold">Stock</th>
              <th className="px-6 py-4 text-xs uppercase tracking-widest font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100">
            {products?.map((product) => (
              <tr key={product.id} className="hover:bg-stone-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-stone-100 overflow-hidden">
                      <img src={product.images?.[0]} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="font-medium">{product.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-stone-500">{product.categories?.name}</td>
                <td className="px-6 py-4 text-sm">${product.price.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm">{product.stock_quantity}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Link href={`/admin/products/${product.id}/edit`} className="p-2 hover:bg-stone-200 rounded-full transition-colors">
                      <Edit className="w-4 h-4 text-stone-600" />
                    </Link>
                    <DeleteButton id={product.id} name={product.name} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
