import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

    if (cart.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-32 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <div className="p-6 bg-white/5 rounded-full border border-white/10 mb-8">
          <ShoppingCart className="h-12 w-12 text-indigo-400" />
        </div>
        <h2 className="text-3xl font-extrabold text-white mb-4">Your cart is empty</h2>
        <p className="text-zinc-400 mb-10 font-light max-w-md">Looks like you haven't added any courses or materials to your cart yet.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-8 py-4 text-sm font-bold tracking-widest uppercase text-white hover:bg-white/20 transition-all border border-white/10"
        >
          Explore Catalog
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-extrabold tracking-tight text-white mb-12">Shopping Cart</h1>

      <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16">
        <div className="lg:col-span-7 xl:col-span-8">
          <ul role="list" className="divide-y divide-white/10 border-t border-white/10">
            {cart.map((item) => (
              <li key={item.id} className="flex py-8">
                <div className="h-28 w-28 flex-shrink-0 overflow-hidden rounded-xl border border-white/10 sm:h-36 sm:w-36 bg-[#111]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover object-center opacity-90"
                  />
                </div>

                <div className="ml-6 flex flex-1 flex-col">
                  <div>
                    <div className="flex justify-between text-base font-bold text-white mb-2">
                      <h3>
                        <Link to={`/product/${item.id}`} className="hover:text-indigo-400 transition-colors">
                          {item.title}
                        </Link>
                      </h3>
                      <p className="ml-4 font-mono w-24 text-right">₹{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <p className="mt-1 text-sm text-gray-400 line-clamp-2 font-light">{item.description}</p>
                  </div>
                  
                  <div className="mt-auto pt-4 flex flex-1 items-end justify-between">
                    <div className="flex items-center border border-white/10 rounded-lg bg-[#0a0a0a]">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-3 py-2 text-gray-400 hover:text-white transition"
                      >
                        -
                      </button>
                      <span className="px-3 py-2 text-sm font-semibold text-white border-x border-white/10 font-mono">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-3 py-2 text-gray-400 hover:text-white transition"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="text-xs font-semibold uppercase tracking-widest text-[#ff4e4e] hover:text-red-400 flex items-center gap-2 transition"
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Order summary */}
        <section className="mt-16 rounded-3xl bg-[#111] border border-white/10 px-6 py-8 sm:p-8 lg:col-span-5 xl:col-span-4 lg:mt-0">
          <h2 className="text-lg font-bold text-white mb-8 border-b border-white/10 pb-4">Order Summary</h2>

          <div className="space-y-6">
            <div className="flex items-center justify-between text-sm">
              <dt className="text-gray-400">Subtotal</dt>
              <dd className="font-mono text-white text-base">₹{cartTotal.toFixed(2)}</dd>
            </div>
            <div className="flex items-center justify-between text-sm">
              <dt className="text-gray-400">Tax</dt>
              <dd className="font-mono text-white text-base">Calculated at checkout</dd>
            </div>
            
            <div className="flex items-center justify-between border-t border-white/10 pt-6">
              <dt className="text-lg font-bold text-white">Order Total</dt>
              <dd className="text-2xl font-bold text-white font-mono">₹{cartTotal.toFixed(2)}</dd>
            </div>
          </div>

          <div className="mt-10">
            <button
              onClick={() => navigate('/checkout')}
              className="w-full rounded-xl bg-indigo-600 px-6 py-4 text-sm tracking-widest uppercase font-bold text-white shadow-[0_0_20px_-5px_rgba(99,102,241,0.4)] hover:bg-indigo-500 transition-all border border-indigo-400/20"
            >
              Checkout Securely
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
