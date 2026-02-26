import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import {
  ShoppingCart,
  Heart,
  Share2,
  ArrowLeft,
  Plus,
  Minus,
  Check,
  Truck,
  Shield,
  RefreshCw,
  Star,
  ChevronRight,
} from 'lucide-react';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../contexts/CartContext';
import StarRating from '../components/common/StarRating';
import LoadingSpinner from '../components/common/LoadingSpinner';

const FAKE_REVIEWS = [
  { id: 1, name: 'Sarah M.', avatar: 'SM', rating: 5, date: 'Jan 15, 2026', comment: 'Absolutely love this product! Exceeded all my expectations. Great quality and fast shipping.' },
  { id: 2, name: 'James R.', avatar: 'JR', rating: 4, date: 'Jan 8, 2026', comment: 'Very good product, exactly as described. Would definitely buy again.' },
  { id: 3, name: 'Emma T.', avatar: 'ET', rating: 5, date: 'Dec 29, 2025', comment: 'Perfect! Came beautifully packaged. Really happy with my purchase.' },
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(id);
  const { addToCart, isInCart, cartCount } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  const inCart = product && isInCart(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  const categoryLabels = {
    electronics: 'Electronics',
    jewelery: 'Jewelry',
    "men's clothing": "Men's Clothing",
    "women's clothing": "Women's Clothing",
  };

  if (loading) return <LoadingSpinner fullScreen />;

  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center px-4">
        <p className="text-red-500 mb-4">{error || 'Product not found'}</p>
        <button
          onClick={() => navigate('/products')}
          className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <Link to="/" className="hover:text-indigo-600 transition-colors">Home</Link>
        <ChevronRight size={14} />
        <Link to="/products" className="hover:text-indigo-600 transition-colors">Products</Link>
        <ChevronRight size={14} />
        <span className="text-gray-600 truncate max-w-xs" style={{ fontWeight: 500 }}>
          {product.title}
        </span>
      </nav>

      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-indigo-600 transition-colors mb-6 group"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
        {/* Product Image */}
        <div className="space-y-3">
          <div className="bg-gray-50 rounded-3xl p-8 flex items-center justify-center" style={{ minHeight: '420px' }}>
            <img
              src={product.image}
              alt={product.title}
              className="max-w-full max-h-96 object-contain hover:scale-105 transition-transform duration-300"
            />
          </div>
          {/* Thumbnail row (decorative) */}
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-16 h-16 bg-gray-50 rounded-xl overflow-hidden border-2 cursor-pointer ${
                  i === 1 ? 'border-indigo-400' : 'border-gray-100 hover:border-gray-300'
                } transition-colors`}
              >
                <img src={product.image} alt="" className="w-full h-full object-contain p-2" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          {/* Category & Badges */}
          <div className="flex items-center gap-2 mb-3">
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="text-xs px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full hover:bg-indigo-100 transition-colors"
              style={{ fontWeight: 600 }}
            >
              {categoryLabels[product.category] || product.category}
            </Link>
            {product.rating?.rate >= 4.5 && (
              <span className="text-xs px-2 py-1 bg-amber-50 text-amber-600 rounded-full" style={{ fontWeight: 600 }}>
                ⭐ Top Rated
              </span>
            )}
          </div>

          <h1
            className="text-gray-900 mb-4"
            style={{ fontWeight: 700, fontSize: 'clamp(1.25rem, 3vw, 1.75rem)', lineHeight: 1.3 }}
          >
            {product.title}
          </h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-5">
            <StarRating
              rating={product.rating?.rate || 0}
              count={product.rating?.count || 0}
              size="md"
              showCount={true}
            />
            <span className="text-gray-400 text-sm">·</span>
            <span className="text-gray-500 text-sm">{product.rating?.count || 0} reviews</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-indigo-600" style={{ fontWeight: 800, fontSize: '2rem' }}>
              ${product.price?.toFixed(2)}
            </span>
            <span className="text-gray-400 line-through text-lg">
              ${(product.price * 1.2).toFixed(2)}
            </span>
            <span className="px-2 py-0.5 bg-green-50 text-green-600 text-sm rounded-lg" style={{ fontWeight: 600 }}>
              17% OFF
            </span>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-gray-700 text-sm" style={{ fontWeight: 500 }}>Quantity:</span>
            <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-lg hover:bg-white flex items-center justify-center text-gray-600 transition-colors"
              >
                <Minus size={14} />
              </button>
              <span className="w-8 text-center text-gray-800" style={{ fontWeight: 700 }}>{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-8 h-8 rounded-lg hover:bg-white flex items-center justify-center text-gray-600 transition-colors"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl transition-all duration-200 ${
                justAdded
                  ? 'bg-green-500 text-white'
                  : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
              style={{ fontWeight: 700 }}
            >
              {justAdded ? (
                <>
                  <Check size={18} /> Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingCart size={18} />
                  {inCart ? 'Add More' : 'Add to Cart'}
                </>
              )}
            </button>
            <button
              onClick={() => setWishlist((v) => !v)}
              className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${
                wishlist
                  ? 'border-red-300 bg-red-50 text-red-500'
                  : 'border-gray-200 text-gray-400 hover:border-gray-300'
              }`}
            >
              <Heart size={18} fill={wishlist ? 'currentColor' : 'none'} />
            </button>
            <button className="w-12 h-12 rounded-xl border-2 border-gray-200 flex items-center justify-center text-gray-400 hover:border-gray-300 transition-colors">
              <Share2 size={18} />
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 p-4 bg-gray-50 rounded-2xl mb-6">
            {[
              { icon: Truck, label: 'Free Shipping', sub: 'Over $50' },
              { icon: Shield, label: 'Secure Buy', sub: '100% Safe' },
              { icon: RefreshCw, label: 'Easy Return', sub: '30 days' },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.label} className="flex flex-col items-center text-center gap-1">
                  <Icon size={18} className="text-indigo-600" />
                  <p className="text-gray-700 text-xs" style={{ fontWeight: 600 }}>{b.label}</p>
                  <p className="text-gray-400 text-[10px]">{b.sub}</p>
                </div>
              );
            })}
          </div>

          {/* Category link */}
          <p className="text-sm text-gray-500">
            Category:{' '}
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="text-indigo-600 hover:underline"
              style={{ fontWeight: 500 }}
            >
              {categoryLabels[product.category] || product.category}
            </Link>
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-100 mb-6">
        <div className="flex gap-1">
          {['description', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 text-sm capitalize transition-colors border-b-2 -mb-px ${
                activeTab === tab
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
              style={{ fontWeight: activeTab === tab ? 600 : 400 }}
            >
              {tab} {tab === 'reviews' && `(${FAKE_REVIEWS.length + (product.rating?.count || 0)})`}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'description' && (
        <div className="max-w-3xl">
          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { label: 'Category', value: categoryLabels[product.category] || product.category },
              { label: 'Rating', value: `${product.rating?.rate}/5` },
              { label: 'Reviews', value: product.rating?.count || 0 },
              { label: 'Price', value: `$${product.price?.toFixed(2)}` },
              { label: 'SKU', value: `SKU-${product.id.toString().padStart(5, '0')}` },
              { label: 'Availability', value: 'In Stock' },
            ].map((attr) => (
              <div key={attr.label} className="p-3 bg-gray-50 rounded-xl">
                <p className="text-gray-400 text-xs mb-1">{attr.label}</p>
                <p className="text-gray-800 text-sm" style={{ fontWeight: 600 }}>{attr.value}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="max-w-3xl space-y-4">
          {/* Rating summary */}
          <div className="flex items-center gap-6 p-5 bg-indigo-50 rounded-2xl mb-6">
            <div className="text-center">
              <p className="text-indigo-600" style={{ fontWeight: 800, fontSize: '3rem', lineHeight: 1 }}>
                {product.rating?.rate?.toFixed(1) || '0.0'}
              </p>
              <StarRating rating={product.rating?.rate || 0} showCount={false} size="sm" />
              <p className="text-gray-400 text-xs mt-1">{product.rating?.count} ratings</p>
            </div>
            <div className="flex-1 space-y-1.5">
              {[5, 4, 3, 2, 1].map((star) => {
                const pct = star === 5 ? 65 : star === 4 ? 20 : star === 3 ? 10 : star === 2 ? 3 : 2;
                return (
                  <div key={star} className="flex items-center gap-2 text-xs text-gray-500">
                    <span className="w-3 text-right">{star}</span>
                    <Star size={10} className="text-amber-400" fill="currentColor" />
                    <div className="flex-1 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-amber-400 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="w-6">{pct}%</span>
                  </div>
                );
              })}
            </div>
          </div>

          {FAKE_REVIEWS.map((rev) => (
            <div key={rev.id} className="p-5 bg-white border border-gray-100 rounded-2xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-600 text-xs flex items-center justify-center" style={{ fontWeight: 700 }}>
                  {rev.avatar}
                </div>
                <div>
                  <p className="text-gray-800 text-sm" style={{ fontWeight: 600 }}>{rev.name}</p>
                  <p className="text-gray-400 text-xs">{rev.date}</p>
                </div>
                <div className="ml-auto">
                  <StarRating rating={rev.rating} showCount={false} size="sm" />
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{rev.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
