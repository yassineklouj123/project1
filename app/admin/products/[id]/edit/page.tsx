// ... existing code ...
import Link from 'next/link';
import ImageUpload from '@/components/admin/ImageUpload';

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
// ... existing code ...
          <div className="col-span-2">
            <label className="block text-xs uppercase tracking-widest font-bold mb-2">Product Image</label>
            <ImageUpload 
              value={formData.image_url} 
              onChange={(url) => setFormData({ ...formData, image_url: url })} 
            />
          </div>
// ... existing code ...
