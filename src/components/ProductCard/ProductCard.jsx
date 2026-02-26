import { useState } from 'react';
import { ShoppingCart, Eye, Heart, Check } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useCart } from '../../contexts/CartContext';
import { formatPrice } from '../../utils/currency';
import StarRating from '../common/StarRating';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const [wishlist, setWishlist] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const inCart = isInCart(product.id);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    setWishlist((v) => !v);
  };

  const categoryLabel = product.category
    ?.split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  const categoryColors = {
    electronics: 'bg-cyan-100 text-cyan-700 border border-cyan-200',
    jewelery: 'bg-orange-100 text-orange-700 border border-orange-200',
    "men's clothing": 'bg-emerald-100 text-emerald-700 border border-emerald-200',
    "women's clothing": 'bg-pink-100 text-pink-700 border border-pink-200',
  };

  const badgeClass = categoryColors[product.category] || 'bg-purple-100 text-purple-700 border border-purple-200';

  return (
    <div
      className="group bg-white rounded-2xl border border-purple-100 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer flex flex-col hover:border-purple-300"
      onClick={() => navigate(`/products/${product.id}`)}
    >
      {/* Image */}
      <div className="relative bg-gradient-to-br from-purple-50 to-blue-50 overflow-hidden" style={{ aspectRatio: '1/1' }}>
        {!imgError ? (
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-300"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300">
            <ShoppingCart size={48} />
          </div>
        )}

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110"
        >
          <Heart
            size={14}
            className={wishlist ? 'text-red-500' : 'text-gray-400'}
            fill={wishlist ? 'currentColor' : 'none'}
          />
        </button>

        {/* Category badge */}
        <div className={`absolute top-3 left-3 px-2 py-0.5 rounded-full text-xs ${badgeClass}`} style={{ fontWeight: 500 }}>
          {categoryLabel}
        </div>

        {/* Quick view button */}
        <div className="absolute inset-x-0 bottom-0 flex justify-center pb-3 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-2 group-hover:translate-y-0">
        <button
          onClick={handleWishlist}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur hover:bg-rose-50 transition-all shadow-lg hover:scale-110 transform"
          aria-label="Add to wishlist"
        >
          <Heart size={18} className={wishlist ? 'text-rose-500 fill-rose-500' : 'text-gray-400 hover:text-rose-400'} />
        </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3
          className="text-gray-800 text-sm mb-1 line-clamp-2 flex-1"
          style={{ fontWeight: 500, lineHeight: '1.4', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
        >
          {product.title}
        </h3>

        <StarRating
          rating={product.rating?.rate || 0}
          count={product.rating?.count || 0}
          size="sm"
        />

        <div className="flex items-center justify-between mt-3">
          <span className="bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent" style={{ fontWeight: 800, fontSize: '1.15rem' }}>
            {formatPrice(product.price)}
          </span>

          <button
            onClick={handleAddToCart}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all duration-200 transform ${
              justAdded
                ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg'
                : inCart
                ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                : 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:shadow-lg hover:scale-105'
            }`}
            style={{ fontWeight: 600 }}
          >
            {justAdded ? (
              <>
                <Check size={13} /> Added!
              </>
            ) : inCart ? (
              <>
                <ShoppingCart size={13} /> In Cart
              </>
            ) : (
              <>
                <ShoppingCart size={13} /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
