import { Link } from 'react-router-dom';
import { Star, BookOpen } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  key?: string | number;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/product/${product.id}`} className="group flex flex-col overflow-hidden rounded-3xl bg-[#121214] border border-white/5 hover:border-indigo-500/30 hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.15)] transition-all duration-300">
      <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-900 relative">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-[#121214]/60 to-transparent opacity-90" />
      </div>
      <div className="flex flex-1 flex-col p-8 -mt-16 relative z-10">
        <div className="flex items-center gap-1.5 mb-4 bg-zinc-900/80 backdrop-blur-md w-fit px-3 py-1.5 rounded-full border border-white/10">
          <Star className="h-3.5 w-3.5 fill-indigo-400 text-indigo-400" />
          <span className="text-xs font-semibold text-zinc-200">{product.rating}</span>
          <span className="text-xs text-zinc-500">({product.reviewCount} students)</span>
        </div>
        <h3 className="text-xl font-bold text-white leading-tight mb-3 group-hover:text-indigo-400 transition-colors">
          {product.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-zinc-400 mb-8 flex-1 font-light leading-relaxed">
          {product.description}
        </p>
        <div className="mt-auto pt-5 flex items-center justify-between border-t border-white/5">
          <p className="text-xl font-bold tracking-tight text-white">₹{product.price.toFixed(2)}</p>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-4 py-2 rounded-full flex items-center gap-2 group-hover:bg-indigo-500/20 transition-colors">
            <BookOpen className="w-4 h-4" />
            Learn
          </span>
        </div>
      </div>
    </Link>
  );
}
