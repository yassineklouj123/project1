'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import ImageUpload from '@/components/admin/ImageUpload';

export default function NewProductPage() {
  const router = useRouter();
  const supabase = createClient();
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    price: '',
    category_id: '',
    image_url: '',
    stock_quantity: '0',
    is_featured: false,
  });

  useEffect(() => {
    const fetchCategories = async () => {
      const { data } = await supabase.from('categories').select('*');
      if (data) setCategories(data);
    };
    fetchCategories();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from('products').insert([
      {
        name: formData.name,
        slug: formData.slug || formData.name.toLowerCase().replace(/ /g, '-'),
        description: formData.description,
        price: parseFloat(formData.price),
        category_id: formData.category_id,
        images: [formData.image_url],
        stock_quantity: parseInt(formData.stock_quantity),
        is_featured: formData.is_featured,
      },
    ]);

    if (error) {
      alert(error.message);
      setLoading(false);
    } else {
      router.push('/admin/products');
      router.refresh();
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <Link href="/admin/products" className="flex items-center gap-2 text-sm text-stone-500 hover:text-stone-900 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </Link>

      <div>
        <h1 className="text-3xl font-serif">Add New Product</h1>
        <p className="text-stone-500 text-sm">Create a new item in your collection</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white border border-stone-200 p-8 space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div className="col-span-2">
            <label className="block text-xs uppercase tracking-widest font-bold mb-2">Product Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full border border-stone-200 p-3 focus:border-stone-900 outline-none transition-colors"
              required
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest font-bold mb-2">Price ($)</label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="w-full border border-stone-200 p-3 focus:border-stone-900 outline-none transition-colors"
              required
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest font-bold mb-2">Category</label>
            <select
              value={formData.category_id}
              onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
              className="w-full border border-stone-200 p-3 focus:border-stone-900 outline-none transition-colors"
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
          <div className="col-span-2">
            <label className="block text-xs uppercase tracking-widest font-bold mb-2">Product Image</label>
            <ImageUpload 
              value={formData.image_url} 
              onChange={(url) => setFormData({ ...formData, image_url: url })} 
            />
          </div>
          <div className="col-span-2">
            <label className="block text-xs uppercase tracking-widest font-bold mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full border border-stone-200 p-3 focus:border-stone-900 outline-none transition-colors h-32"
              required
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest font-bold mb-2">Stock Quantity</label>
            <input
              type="number"
              value={formData.stock_quantity}
              onChange={(e) => setFormData({ ...formData, stock_quantity: e.target.value })}
              className="w-full border border-stone-200 p-3 focus:border-stone-900 outline-none transition-colors"
              required
            />
          </div>
          <div className="flex items-center gap-3 pt-8">
            <input
              type="checkbox"
              id="is_featured"
              checked={formData.is_featured}
              onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
              className="w-4 h-4 accent-stone-900"
            />
            <label htmlFor="is_featured" className="text-xs uppercase tracking-widest font-bold">Featured Product</label>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-stone-900 text-white py-4 text-sm uppercase tracking-widest hover:bg-stone-800 transition-colors disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Create Product'}
        </button>
      </form>
    </div>
  );
}
