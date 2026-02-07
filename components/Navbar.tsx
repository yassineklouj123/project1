'use client';

import Link from 'next/link';
import { ShoppingBag, User, Search, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button className="lg:hidden">
            <Menu className="w-6 h-6" />
          </button>
          <div className="hidden lg:flex items-center gap-8 text-sm uppercase tracking-widest font-medium">
            <Link href="/shop" className="hover:text-stone-500 transition-colors">Shop</Link>
            <Link href="/about" className="hover:text-stone-500 transition-colors">About</Link>
          </div>
        </div>

        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <h1 className="text-2xl md:text-3xl font-serif tracking-tighter">MAISON CROCHET</h1>
        </Link>

        <div className="flex items-center gap-6">
          <Search className="w-5 h-5 cursor-pointer hover:text-stone-500 transition-colors" />
          <Link href="/account">
            <User className="w-5 h-5 hover:text-stone-500 transition-colors" />
          </Link>
          <Link href="/cart" className="relative">
            <ShoppingBag className="w-5 h-5 hover:text-stone-500 transition-colors" />
            <span className="absolute -top-2 -right-2 bg-stone-900 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
