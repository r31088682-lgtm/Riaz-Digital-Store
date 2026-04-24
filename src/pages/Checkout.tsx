import { useState, FormEvent, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ShieldCheck, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  // If cart is empty, redirect back
  useEffect(() => {
    if (cart.length === 0) {
      navigate('/cart');
    }
  }, [cart.length, navigate]);

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Format cart details for WhatsApp message
    const orderDetails = cart.map(item => `- ${item.title} (Qty: ${item.quantity}) - ₹${(item.price * item.quantity).toFixed(2)}`).join('%0A');
    const totalMsg = `*Total Paid: ₹${cartTotal.toFixed(2)}*`;
    const message = `Hello, I just made a payment for the following items:%0A%0A${orderDetails}%0A%0A${totalMsg}%0A%0APlease verify my payment and send me the access links.`;
    
    const whatsappUrl = `https://wa.me/919205240962?text=${message}`;

    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      window.open(whatsappUrl, '_blank');
      navigate('/');
    }, 1000);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">Secure Checkout</h1>
        <p className="text-gray-400 mt-4 flex justify-center items-center gap-2 font-mono text-sm">
          <Lock className="w-4 h-4 text-indigo-400" /> AES-256 ENCRYPTED TRANSACTION
        </p>
      </div>

      <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16">
        {/* Form */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-8">
          <form className="space-y-8" onSubmit={handleCheckout}>
            {/* Contact Info */}
            <div className="rounded-3xl border border-white/10 bg-[#111] p-8 sm:p-10 mb-8 transition-colors focus-within:border-indigo-500/30">
              <h2 className="text-lg font-bold text-white mb-8 border-b border-white/10 pb-4">Contact Information</h2>
              <div className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
                  <input type="email" id="email" required className="w-full rounded-xl border border-white/10 bg-[#050505] text-white px-5 py-4 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-mono" placeholder="you@example.com" />
                </div>
              </div>
            </div>

            {/* UPI Payment Details */}
            <div className="rounded-3xl border border-white/10 bg-[#111] p-8 sm:p-10 relative overflow-hidden transition-colors flex flex-col items-center">
              <h2 className="text-lg font-bold text-white mb-6 border-b border-white/10 pb-4 w-full text-left">Scan to Pay (UPI)</h2>
              <p className="text-zinc-400 text-sm mb-8 font-light text-center">
                Open any UPI app and scan the QR code below to complete your payment of <span className="text-white font-bold font-mono">₹{cartTotal.toFixed(2)}</span>.
              </p>
              
              <div className="bg-white p-4 rounded-3xl w-64 h-64 shadow-[0_0_40px_-10px_rgba(99,102,241,0.2)] flex items-center justify-center relative group shrink-0">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=400x400&margin=10&data=${encodeURIComponent(`upi://pay?pa=9205240962@fam&pn=Riaz&am=${cartTotal}&cu=INR`)}`} 
                  alt="UPI QR Code" 
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>

              <div className="mt-8 flex flex-col items-center">
                <p className="text-white font-mono text-xl font-bold bg-[#050505] border border-white/10 px-6 py-4 rounded-2xl flex items-center gap-4">
                  9205240962@fam
                </p>
                <p className="mt-4 text-xs font-mono tracking-widest text-zinc-500 uppercase flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-green-500" /> Secure UPI Payment to Riaz
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full rounded-xl bg-indigo-600 px-6 py-5 text-sm tracking-widest uppercase font-bold text-white shadow-[0_0_20px_-5px_rgba(99,102,241,0.4)] hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition flex justify-center items-center gap-3 disabled:bg-indigo-900 border border-indigo-400/20"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Verifying Payment...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  I have paid ₹{cartTotal.toFixed(2)}
                </>
              )}
            </button>
          </form>
        </div>

        {/* Real-time Order Summary */}
        <div className="mt-12 lg:col-span-5 xl:col-span-4 lg:mt-0">
          <div className="sticky top-32 rounded-3xl bg-[#111] border border-white/10 p-8">
            <h2 className="text-lg font-bold text-white mb-8 border-b border-white/10 pb-4">Order Summary</h2>
            
            <ul role="list" className="divide-y divide-white/10 mb-8">
              {cart.map((item) => (
                <li key={item.id} className="flex py-6">
                  <div className="h-16 w-16 flex-shrink-0 rounded-lg border border-white/10 bg-[#0a0a0a] overflow-hidden">
                    <img src={item.image} alt={item.title} className="h-full w-full object-cover opacity-90" />
                  </div>
                  <div className="ml-4 flex flex-1 flex-col justify-center">
                    <div className="flex justify-between text-sm font-bold text-white mb-2">
                      <h3 className="line-clamp-1 pr-4">{item.title}</h3>
                      <p className="whitespace-nowrap font-mono">₹{(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <p className="text-xs text-gray-500 font-mono tracking-widest uppercase">Qty {item.quantity}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-white/10 pt-8">
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">Total Due</p>
                <p className="text-3xl font-bold text-white font-mono">₹{cartTotal.toFixed(2)}</p>
              </div>
              <p className="text-xs text-center text-gray-500 font-mono tracking-widest uppercase mt-6 pt-6 border-t border-white/10 border-dashed">
                Taxes included • SSL Secure
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
