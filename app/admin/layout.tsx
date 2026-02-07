import Link from 'next/link';
import { LayoutDashboard, ShoppingBag, Tag, Users, LogOut } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-stone-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-stone-900 text-white flex flex-col">
        <div className="p-8">
          <h1 className="text-xl font-serif tracking-tighter">MAISON CROCHET</h1>
          <p className="text-[10px] uppercase tracking-[0.3em] text-stone-500 mt-1">Admin Panel</p>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-white/10 rounded-lg transition-colors">
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </Link>
          <Link href="/admin/products" className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-white/10 rounded-lg transition-colors">
            <ShoppingBag className="w-4 h-4" />
            Products
          </Link>
          <Link href="/admin/categories" className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-white/10 rounded-lg transition-colors">
            <Tag className="w-4 h-4" />
            Categories
          </Link>
        </nav>

        <div className="p-4 border-t border-white/10">
          <button className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-white/10 rounded-lg transition-colors w-full text-left">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-12">
        {children}
      </main>
    </div>
  );
}
