import { useState, FormEvent, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import { Trash2, Plus, LayoutDashboard, Lock, KeyRound } from 'lucide-react';

export function Admin() {
  const { products, addProduct, deleteProduct } = useProducts();
  const [isAdding, setIsAdding] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if device is already authorized
    const isAuthorized = localStorage.getItem('riaz_admin_authorized');
    if (isAuthorized === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    // Use a simple passcode: 'admin123' (Can be changed here or use an env variable)
    const SECRET_PASSCODE = import.meta.env.VITE_ADMIN_PASSCODE || 'air88584';
    
    if (passcode === SECRET_PASSCODE) {
      setIsAuthenticated(true);
      localStorage.setItem('riaz_admin_authorized', 'true');
      setError('');
    } else {
      setError('Incorrect passcode');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('riaz_admin_authorized');
  };

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    image: '',
    features: ''
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        // Create an image element to resize
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const max_size = 800; // max width or height

          if (width > height) {
            if (width > max_size) {
              height *= max_size / width;
              width = max_size;
            }
          } else {
            if (height > max_size) {
              width *= max_size / height;
              height = max_size;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          // Compress to JPEG with 0.7 quality
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          setFormData({ ...formData, image: dataUrl });
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsAdding(false); // Can disable form while submitting instead, but setting this false closes it fast.
    
    // Fallback image if empty
    const finalImage = formData.image || 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?auto=format&fit=crop&q=80&w=1000';

    const featureList = formData.features.split(',').map(f => f.trim()).filter(f => f);

    try {
      await addProduct({
        title: formData.title,
        description: formData.description,
        price: parseFloat(formData.price),
        image: finalImage,
        features: featureList
      });
      setFormData({ title: '', description: '', price: '', image: '', features: '' });
    } catch (err) {
      console.error("Failed to add product", err);
      // Re-show form if failed?
      setIsAdding(true);
    }
  };

  if (!isAuthenticated) {
    return (
      <main className="mx-auto max-w-md px-4 py-32 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-[#111] p-8 sm:p-10 text-center shadow-[0_0_40px_-10px_rgba(0,0,0,0.5)]">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-500/10 border border-indigo-500/20 mb-8">
            <Lock className="h-10 w-10 text-indigo-400" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">Admin Portal</h1>
          <p className="text-sm text-gray-400 mb-8 font-light">
            Enter the authorized passcode to continue.
          </p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <input
                type="password"
                required
                value={passcode}
                onChange={e => setPasscode(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#050505] text-white px-5 py-4 text-center tracking-[0.5em] focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-mono placeholder:tracking-normal"
                placeholder="PASSCODE"
              />
            </div>
            {error && <p className="text-xs font-semibold uppercase tracking-widest text-red-400">{error}</p>}
            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 px-6 py-4 text-sm font-bold tracking-widest uppercase text-white hover:bg-indigo-500 transition-all flex justify-center items-center gap-3 border border-indigo-400/20 shadow-[0_0_20px_-5px_rgba(99,102,241,0.3)]"
            >
              <KeyRound className="w-4 h-4" />
              Unlock System
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white flex items-center gap-4">
            <LayoutDashboard className="w-10 h-10 text-indigo-400" />
            Instructor Dashboard
          </h1>
          <p className="text-gray-400 mt-2 font-mono text-sm tracking-widest uppercase">Content Management &middot; Authenticated</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-white/20 transition-all border border-white/10"
          >
            {isAdding ? 'Cancel' : <><Plus className="w-4 h-4"/> Add Course</>}
          </button>
          <button
            onClick={handleLogout}
            className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-red-400 transition-colors px-4 py-3"
          >
            Lock
          </button>
        </div>
      </div>

      {isAdding && (
        <div className="mb-16 rounded-3xl border border-white/10 bg-[#111] p-8 sm:p-10 relative overflow-hidden">
          <h2 className="text-lg font-bold text-white mb-8 border-b border-white/10 pb-4">Publish New Material</h2>
          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Course Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  className="w-full rounded-xl border border-white/10 bg-[#050505] text-white px-5 py-4 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
                  placeholder="e.g. Minimalist Framer Template"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Description</label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full rounded-xl border border-white/10 bg-[#050505] text-white px-5 py-4 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
                  placeholder="Describe your product..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Price Value (₹)</label>
                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={e => setFormData({...formData, price: e.target.value})}
                  className="w-full rounded-xl border border-white/10 bg-[#050505] text-white px-5 py-4 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
                  placeholder="2499"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Cover Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full rounded-xl border border-white/10 bg-[#050505] text-white px-5 py-3 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-indigo-500/10 file:text-indigo-400 hover:file:bg-indigo-500/20"
                />
                {formData.image && (
                  <div className="mt-4 flex items-center gap-4">
                    <img src={formData.image} alt="Preview" className="h-16 w-16 rounded-xl object-cover border border-white/10" />
                    <button type="button" onClick={() => setFormData({ ...formData, image: '' })} className="text-xs text-red-400 hover:text-red-300 transition-colors uppercase tracking-widest font-bold">Remove</button>
                  </div>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Learning Outcomes / Features (comma separated)</label>
                <input
                  type="text"
                  required
                  value={formData.features}
                  onChange={e => setFormData({...formData, features: e.target.value})}
                  className="w-full rounded-xl border border-white/10 bg-[#050505] text-white px-5 py-4 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all"
                  placeholder="Feature 1, Feature 2, Feature 3"
                />
              </div>
            </div>

            <div className="flex justify-end pt-6 border-t border-white/10">
              <button
                type="submit"
                className="rounded-xl bg-indigo-600 px-8 py-4 text-xs font-bold uppercase tracking-widest text-white hover:bg-indigo-500 transition-all border border-indigo-400/20 shadow-[0_0_20px_-5px_rgba(99,102,241,0.3)]"
              >
                Publish Course
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Product List */}
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-lg font-bold text-white uppercase tracking-widest">Course Catalog</h2>
        <span className="bg-[#111] border border-white/10 text-gray-400 px-3 py-1 rounded-full text-xs font-mono">{products.length} Items</span>
      </div>
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111]">
        <ul role="list" className="divide-y divide-white/10">
          {products.map((product) => (
            <li key={product.id} className="flex items-center justify-between p-6 hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-6">
                <div className="h-20 w-20 rounded-xl overflow-hidden bg-[#050505] border border-white/5 flex-shrink-0">
                  <img src={product.image} alt="" className="h-full w-full object-cover opacity-90" />
                </div>
                <div>
                  <p className="font-bold text-white text-lg mb-1">{product.title}</p>
                  <p className="text-sm text-gray-400 font-mono flex items-center gap-3">
                    ₹{product.price.toFixed(2)}
                    <span className="text-xs bg-white/5 px-2 py-0.5 rounded border border-white/10">ID: {product.id.split('_')[1] || product.id}</span>
                  </p>
                </div>
              </div>
              <button
                onClick={() => deleteProduct(product.id)}
                className="p-3 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                title="Delete product"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </li>
          ))}
          {products.length === 0 && (
            <li className="p-12 text-center text-gray-500 font-light italic">Database is empty. Initialize a new course above.</li>
          )}
        </ul>
      </div>
    </main>
  );
}
