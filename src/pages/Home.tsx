import { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { ProductCard } from '../components/ProductCard';
import { Search } from 'lucide-react';

export function Home() {
  const { products } = useProducts();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 relative">
      <div className="absolute inset-0 -z-10 h-full w-full bg-[#09090b] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-indigo-500 opacity-20 blur-[100px]"></div>

      <div className="mb-24 text-center flex flex-col items-center mt-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-400 text-xs font-semibold uppercase tracking-widest mb-8 shadow-[0_0_20px_-5px_rgba(99,102,241,0.2)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          Master Your Craft
        </div>
        <h1 className="text-5xl font-extrabold tracking-tight text-white md:text-7xl mb-6 leading-tight">
          Accelerate your <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400">knowledge and career.</span>
        </h1>
        <p className="mx-auto max-w-2xl text-lg text-zinc-400 font-light leading-relaxed mb-12">
          Unlock premium video courses, extensive ebooks, and expertly crafted handbooks designed to upgrade your skills.
        </p>

        <div className="relative w-full max-w-xl mx-auto group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-indigo-400 transition-colors">
            <Search className="h-5 w-5" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-4 rounded-2xl border border-white/10 bg-[#121214]/80 backdrop-blur-md focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 shadow-2xl transition-all text-white placeholder:text-zinc-600 outline-none"
            placeholder="Search for courses, ebooks, handbooks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-[#121214]/50 rounded-3xl border border-white/5 backdrop-blur-sm">
          <Search className="h-12 w-12 text-zinc-600 mx-auto mb-4" />
          <h2 className="text-lg font-bold text-white mb-2">No results found</h2>
          <p className="text-zinc-500">We couldn't find anything matching "{searchQuery}".</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
