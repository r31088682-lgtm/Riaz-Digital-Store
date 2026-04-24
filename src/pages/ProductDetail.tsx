import { useState, FormEvent } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, Check, ShieldCheck, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { initialReviews } from '../data';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import { Review } from '../types';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { products } = useProducts();
  const [isAdded, setIsAdded] = useState(false);
  
  const product = products.find((p) => p.id === id);
  const [reviews, setReviews] = useState<Review[]>(
    initialReviews.filter((r) => r.productId === id)
  );

  const [newReview, setNewReview] = useState({ rating: 5, comment: '', author: '' });

  if (!product) {
    return (
      <div className="flex h-96 items-center justify-center">
        <p className="text-lg text-gray-500">Product not found.</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newReview.comment.trim() || !newReview.author.trim()) return;
    
    const review: Review = {
      id: `r_${Date.now()}`,
      productId: product.id,
      author: newReview.author,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0]
    };
    
    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, comment: '', author: '' });
  };

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
        {/* Image */}
        <div className="aspect-[4/3] overflow-hidden rounded-3xl bg-[#121214] border border-white/5 mb-8 lg:mb-0 relative group shadow-2xl">
          <img src={product.image} alt={product.title} className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/40 to-transparent opacity-80 pointer-events-none" />
        </div>

        {/* Product Info */}
        <div className="flex flex-col pt-4">
          <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl mb-6 leading-tight">
            {product.title}
          </h1>
          
          <div className="flex items-center gap-4 mb-8 bg-[#121214]/50 border border-white/5 w-fit px-5 py-3 rounded-2xl backdrop-blur-md">
            <p className="text-3xl font-bold text-white">₹{product.price.toFixed(2)}</p>
            <div className="flex items-center gap-1.5 border-l pl-4 border-white/10">
              <Star className="h-5 w-5 fill-indigo-400 text-indigo-400" />
              <span className="text-base font-semibold text-zinc-200">{product.rating}</span>
              <span className="text-sm text-zinc-500">({product.reviewCount} students)</span>
            </div>
          </div>

          <p className="text-lg text-zinc-400 mb-10 leading-relaxed font-light">
            {product.description}
          </p>

          <div className="mb-10 bg-[#121214] rounded-3xl p-8 border border-white/5">
            <h3 className="text-xs font-semibold text-zinc-400 mb-6 uppercase tracking-widest flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> What you'll learn
            </h3>
            <ul className="space-y-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6">
              {product.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-4 text-sm text-zinc-300">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 mt-0.5">
                    <Check className="h-3.5 w-3.5 text-indigo-400" />
                  </span>
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={handleAddToCart}
              disabled={isAdded}
              className={`w-full sm:flex-1 flex items-center justify-center gap-3 rounded-xl px-8 py-4 text-base font-bold text-white transition-all duration-300 border ${
                isAdded 
                  ? 'bg-green-500/20 text-green-400 border-green-500/30' 
                  : 'bg-indigo-600 border-indigo-500/50 hover:bg-indigo-500 hover:shadow-[0_0_30px_-5px_rgba(99,102,241,0.4)] shadow-[0_0_20px_-5px_rgba(99,102,241,0.2)]'
              }`}
            >
              {isAdded ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Added to Enrollment
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  Enroll Now
                </>
              )}
            </button>
            <p className="flex items-center justify-center gap-2 text-sm text-zinc-400 bg-[#121214] px-6 py-4 rounded-xl border border-white/5 whitespace-nowrap w-full sm:w-auto">
                <ShieldCheck className="w-5 h-5 text-green-500/70" />
                Secure Checkout
            </p>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-32 border-t border-white/10 pt-16">
        <h2 className="text-2xl font-bold tracking-tight text-white mb-10">Customer Reviews</h2>
        
        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12">
          {/* Write a review */}
          <div className="lg:col-span-4 mb-12 lg:mb-0">
            <div className="bg-[#111] border border-white/10 rounded-2xl p-6">
              <h3 className="text-lg font-medium text-white mb-2">Share your thoughts</h3>
              <p className="text-sm text-gray-500 mb-6">If you've used this product, share your thoughts with other customers.</p>
              
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={newReview.author}
                    onChange={e => setNewReview({...newReview, author: e.target.value})}
                    className="w-full rounded-lg border border-white/10 bg-[#050505] text-white px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Rating</label>
                  <select
                    value={newReview.rating}
                    onChange={e => setNewReview({...newReview, rating: Number(e.target.value)})}
                    className="w-full rounded-lg border border-white/10 bg-[#050505] text-white px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors appearance-none"
                  >
                    <option value={5}>5 - Excellent</option>
                    <option value={4}>4 - Good</option>
                    <option value={3}>3 - Okay</option>
                    <option value={2}>2 - Poor</option>
                    <option value={1}>1 - Terrible</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Review</label>
                  <textarea
                    required
                    rows={4}
                    value={newReview.comment}
                    onChange={e => setNewReview({...newReview, comment: e.target.value})}
                    className="w-full rounded-lg border border-white/10 bg-[#050505] text-white px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-white/10 px-4 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors mt-2"
                 >
                  Submit Review
                </button>
              </form>
            </div>
          </div>

          {/* Review List */}
          <div className="lg:col-span-8 space-y-6">
            {reviews.length === 0 ? (
              <p className="text-gray-500 text-sm italic bg-[#111] p-6 rounded-2xl border border-white/5 text-center">No reviews yet. Be the first!</p>
            ) : (
              reviews.map(review => (
                <div key={review.id} className="bg-[#111] border border-white/5 rounded-2xl p-6 transition-all hover:bg-white/5">
                  <div className="flex items-center mb-3">
                    <div className="flex items-center bg-[#050505] px-2 py-1 rounded-full border border-white/5">
                      {[0, 1, 2, 3, 4].map((rating) => (
                        <Star
                          key={rating}
                          className={`h-3 w-3 ${
                            review.rating > rating ? 'text-amber-400 fill-amber-400' : 'text-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                    <p className="ml-4 text-sm font-medium text-white">{review.author}</p>
                    <span className="mx-2 text-white/20">&middot;</span>
                    <p className="text-xs text-gray-500 font-mono">{review.date}</p>
                  </div>
                  <p className="text-sm text-gray-400 leading-relaxed font-light">"{review.comment}"</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
