'use client';

import { Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function DeleteButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();
  const supabase = createClient();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;

    setIsDeleting(true);
    const { error } = await supabase.from('products').delete().eq('id', id);

    if (error) {
      alert(error.message);
      setIsDeleting(false);
    } else {
      router.refresh();
    }
  };

  return (
    <button 
      onClick={handleDelete}
      disabled={isDeleting}
      className="p-2 hover:bg-red-50 rounded-full transition-colors disabled:opacity-50"
    >
      <Trash2 className={`w-4 h-4 ${isDeleting ? 'text-stone-300' : 'text-red-500'}`} />
    </button>
  );
}
