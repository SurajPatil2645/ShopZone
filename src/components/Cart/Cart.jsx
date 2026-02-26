import { useEffect, useRef } from 'react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, Tag } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useCart } from '../../contexts/CartContext';
import { formatPrice } from '../../utils/currency';

export default function Cart() {
  const {
    cartItems,
    cartCount,
    cartSubtotal,
    shippingCost,
    cartGrandTotal,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
  } = useCart();
  const navigate = useNavigate();
  const drawerRef = useRef(null);

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isCartOpen]);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') closeCart();
    }
    if (isCartOpen) document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isCartOpen, closeCart]);

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="flex-1 bg-black/50 backdrop-blur-sm"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className="w-full max-w-md bg-white flex flex-col shadow-2xl animate-slide-in-right"
        style={{ animation: 'slideInRight 0.3s ease-out' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-indigo-600" />
            <h2 className="text-gray-900" style={{ fontWeight: 600, fontSize: '1.1rem' }}>
              Shopping Cart
            </h2>
            {cartCount > 0 && (
              <span className="px-2 py-0.5 bg-indigo-100 text-indigo-600 text-xs rounded-full" style={{ fontWeight: 600 }}>
                {cartCount}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-16 px-6 text-center">
              <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
                <ShoppingBag size={32} className="text-indigo-300" />
              </div>
              <h3 className="text-gray-700 mb-1" style={{ fontWeight: 600 }}>Your cart is empty</h3>
              <p className="text-gray-400 text-sm mb-6">Add some products to get started!</p>
              <button
                onClick={() => { closeCart(); navigate('/products'); }}
                className="px-5 py-2.5 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition-colors"
                style={{ fontWeight: 500 }}
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onRemove={removeFromCart}
                  onUpdateQty={updateQuantity}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-100 px-5 py-4 space-y-4 bg-gray-50/50">
            {/* Free shipping notice */}
            {shippingCost > 0 && (
              <div className="flex items-center gap-2 p-2.5 bg-amber-50 border border-amber-100 rounded-lg">
                <Tag size={14} className="text-amber-500 shrink-0" />
                <p className="text-xs text-amber-700">
                  Add <strong>{formatPrice(50000 - cartSubtotal)}</strong> more for free shipping!
                </p>
              </div>
            )}
            {shippingCost === 0 && (
              <div className="flex items-center gap-2 p-2.5 bg-green-50 border border-green-100 rounded-lg">
                <Tag size={14} className="text-green-500 shrink-0" />
                <p className="text-xs text-green-700" style={{ fontWeight: 500 }}>🎉 You qualify for free shipping!</p>
              </div>
            )}

            {/* Totals */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal ({cartCount} items)</span>
                <span>{formatPrice(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span className={shippingCost === 0 ? 'text-green-600' : ''} style={{ fontWeight: shippingCost === 0 ? 600 : 400 }}>
                  {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200">
                <span className="text-gray-900" style={{ fontWeight: 700 }}>Total</span>
                <span className="text-indigo-600" style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                  {formatPrice(cartGrandTotal)}
                </span>
              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-2">
              <button
                onClick={handleCheckout}
                className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
                style={{ fontWeight: 600 }}
              >
                Checkout <ArrowRight size={16} />
              </button>
              <button
                onClick={() => { closeCart(); navigate('/cart'); }}
                className="w-full py-2.5 text-indigo-600 text-sm hover:bg-indigo-50 rounded-xl transition-colors"
                style={{ fontWeight: 500 }}
              >
                View Full Cart
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

function CartItem({ item, onRemove, onUpdateQty }) {
  return (
    <div className="flex gap-3 p-4">
      <div className="w-16 h-16 bg-gray-50 rounded-lg overflow-hidden shrink-0 border border-gray-100">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-contain p-1"
          loading="lazy"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-gray-800 text-sm line-clamp-2 mb-1" style={{ fontWeight: 500, lineHeight: 1.3 }}>
          {item.title}
        </p>
        <p className="text-indigo-600 text-sm" style={{ fontWeight: 700 }}>
          {formatPrice(item.price * item.quantity)}
        </p>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-0.5">
            <button
              onClick={() => onUpdateQty(item.id, item.quantity - 1)}
              className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-white transition-colors text-gray-500 hover:text-gray-700"
            >
              <Minus size={12} />
            </button>
            <span className="w-6 text-center text-sm text-gray-700" style={{ fontWeight: 600 }}>
              {item.quantity}
            </span>
            <button
              onClick={() => onUpdateQty(item.id, item.quantity + 1)}
              className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-white transition-colors text-gray-500 hover:text-gray-700"
            >
              <Plus size={12} />
            </button>
          </div>
          <button
            onClick={() => onRemove(item.id)}
            className="p-1 text-gray-300 hover:text-red-400 transition-colors"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
