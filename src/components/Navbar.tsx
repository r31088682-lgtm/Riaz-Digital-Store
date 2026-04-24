import { Link } from 'react-router-dom';
import { ShoppingCart, GraduationCap } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function Navbar() {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#09090b]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 text-white group">
              <div className="p-2 bg-indigo-500/10 rounded-xl border border-indigo-500/20 group-hover:bg-indigo-500/20 transition-colors">
                <GraduationCap className="h-6 w-6 text-indigo-400" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white uppercase tracking-widest text-sm">Riaz Academy</span>
            </Link>
          </div>
          <div className="flex items-center gap-8 border border-white/10 rounded-full px-6 py-2 bg-[#121214]">
            <Link to="/admin" className="text-xs font-semibold uppercase tracking-widest text-zinc-400 hover:text-indigo-400 transition-colors">
              Admin
            </Link>
            <Link to="/" className="text-xs font-semibold uppercase tracking-widest text-zinc-400 hover:text-white transition-colors">
              Catalog
            </Link>
            <Link to="/cart" className="group relative flex items-center p-1">
              <ShoppingCart className="h-5 w-5 text-zinc-400 group-hover:text-white transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 inline-flex items-center justify-center rounded-full bg-indigo-500 px-1.5 py-0.5 text-[10px] font-bold text-white shadow-sm ring-2 ring-[#09090b]">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
