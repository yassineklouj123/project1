'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export default function ProductCard({ id, name, price, image, category }: ProductCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group cursor-pointer"
    >
      <Link href={`/product/${id}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-stone-100 mb-4">
          <img 
            src={image} 
            alt={name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
        </div>
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-widest text-stone-400">{category}</p>
          <h3 className="font-serif text-lg">{name}</h3>
          <p className="text-stone-600">${price.toLocaleString()}</p>
        </div>
      </Link>
    </motion.div>
  );
}
