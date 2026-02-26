import { useNavigate, Link } from 'react-router';
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  ArrowRight,
  Tag,
  Shield,
  Truck,
  ChevronRight,
} from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import EmptyState from '../components/common/EmptyState';

export default function CartPage() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    shippingCost,
    cartGrandTotal,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Your cart is empty"
        description="Looks like you haven't added anything to your cart yet. Discover our amazing products!"
        actionLabel="Start Shopping"
        actionPath="/products"
      />
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => navigate('/products')}
          className="p-2 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-gray-900" style={{ fontWeight: 700, fontSize: '1.75rem' }}>Shopping Cart</h1>
          <p className="text-gray-400 text-sm">{cartCount} item{cartCount !== 1 ? 's' : ''} in your cart</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-3">
          {/* Clear cart */}
          <div className="flex justify-end">
            <button
              onClick={clearCart}
              className="text-xs text-red-400 hover:text-red-600 transition-colors flex items-center gap-1"
            >
              <Trash2 size={12} /> Clear All
            </button>
          </div>

          {cartItems.map((item) => (
            <CartItemRow
              key={item.id}
              item={item}
              onRemove={removeFromCart}
              onUpdateQty={updateQuantity}
            />
          ))}

          {/* Continue shopping */}
          <Link
            to="/products"
            className="flex items-center gap-2 text-indigo-600 text-sm hover:text-indigo-700 transition-colors pt-2"
            style={{ fontWeight: 500 }}
          >
            <ArrowLeft size={14} /> Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-24">
            <h2 className="text-gray-900 mb-4" style={{ fontWeight: 700, fontSize: '1.1rem' }}>Order Summary</h2>

            {/* Free shipping progress */}
            {shippingCost > 0 && (
              <div className="mb-4 p-3 bg-amber-50 rounded-xl border border-amber-100">
                <div className="flex items-center gap-2 mb-2">
                  <Tag size={13} className="text-amber-500" />
                  <p className="text-xs text-amber-700" style={{ fontWeight: 500 }}>
                    Add ${(50 - cartSubtotal).toFixed(2)} more for free shipping!
                  </p>
                </div>
                <div className="h-1.5 bg-amber-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all duration-300"
                    style={{ width: `${Math.min((cartSubtotal / 50) * 100, 100)}%` }}
                  />
                </div>
              </div>
            )}
            {shippingCost === 0 && (
              <div className="mb-4 p-3 bg-green-50 rounded-xl border border-green-100">
                <p className="text-xs text-green-700" style={{ fontWeight: 500 }}>
                  🎉 You qualify for <strong>FREE shipping!</strong>
                </p>
              </div>
            )}

            {/* Totals */}
            <div className="space-y-3 mb-5">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal ({cartCount} items)</span>
                <span>${cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span className={shippingCost === 0 ? 'text-green-600' : ''} style={{ fontWeight: shippingCost === 0 ? 600 : 400 }}>
                  {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Tax (est.)</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between">
                <span className="text-gray-900" style={{ fontWeight: 700 }}>Total</span>
                <span className="text-indigo-600" style={{ fontWeight: 800, fontSize: '1.2rem' }}>
                  ${cartGrandTotal.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full flex items-center justify-center gap-2 py-3.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors mb-3"
              style={{ fontWeight: 700 }}
            >
              Proceed to Checkout <ArrowRight size={16} />
            </button>

            {/* Trust signals */}
            <div className="space-y-2 pt-3 border-t border-gray-50">
              {[
                { icon: Shield, text: 'Secure & encrypted checkout' },
                { icon: Truck, text: 'Free shipping over $50' },
              ].map((t) => {
                const Icon = t.icon;
                return (
                  <div key={t.text} className="flex items-center gap-2 text-xs text-gray-400">
                    <Icon size={12} className="text-green-500 shrink-0" />
                    {t.text}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartItemRow({ item, onRemove, onUpdateQty }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 flex items-start gap-4 hover:shadow-sm transition-shadow">
      {/* Image */}
      <div
        onClick={() => (window.location.href = `/products/${item.id}`)}
        className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden shrink-0 cursor-pointer hover:opacity-80 transition-opacity border border-gray-100"
      >
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-contain p-2"
          loading="lazy"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-gray-800 text-sm mb-0.5 line-clamp-2" style={{ fontWeight: 600, lineHeight: 1.3 }}>
              {item.title}
            </p>
            <p className="text-gray-400 text-xs capitalize">{item.category}</p>
          </div>
          <button
            onClick={() => onRemove(item.id)}
            className="p-1.5 text-gray-300 hover:text-red-400 hover:bg-red-50 rounded-lg transition-colors shrink-0"
          >
            <Trash2 size={15} />
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          {/* Quantity */}
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-0.5">
            <button
              onClick={() => onUpdateQty(item.id, item.quantity - 1)}
              className="w-7 h-7 rounded-md hover:bg-white flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors"
            >
              <Minus size={13} />
            </button>
            <span className="w-7 text-center text-sm text-gray-700" style={{ fontWeight: 700 }}>
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQty(item.id, item.quantity + 1)}
              className="w-7 h-7 rounded-md hover:bg-white flex items-center justify-center text-gray-500 hover:text-gray-700 transition-colors"
            >
              <Plus size={13} />
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="text-indigo-600" style={{ fontWeight: 700, fontSize: '1rem' }}>
              ${(item.price * item.quantity).toFixed(2)}
            </p>
            {item.quantity > 1 && (
              <p className="text-gray-400 text-xs">${item.price.toFixed(2)} each</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
