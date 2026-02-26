import { useState } from 'react';
import { Zap, X, Tag, AlertCircle, Check } from 'lucide-react';
import { useCoupon } from '../../contexts/CouponContext';
import { getCouponHint } from '../../data/coupons';
import { formatPrice } from '../../utils/currency';

export default function CouponInput({ subtotal = 0 }) {
  const { appliedCoupon, discountAmount, error, validateAndApplyCoupon, removeCoupon, clearError } = useCoupon();
  const [couponCode, setCouponCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      return;
    }

    setIsLoading(true);
    clearError();

    // Simulate API call
    await new Promise(r => setTimeout(r, 500));

    validateAndApplyCoupon(couponCode, subtotal);
    setIsLoading(false);

    if (!error) {
      setCouponCode('');
    }
  };

  const handleRemove = () => {
    removeCoupon();
    setCouponCode('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleApplyCoupon();
    }
  };

  return (
    <div className="space-y-4">
      {/* Applied Coupon Display */}
      {appliedCoupon ? (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3 flex-1">
              <div className="mt-1 p-2 bg-green-100 rounded-lg">
                <Check size={18} className="text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-green-900">Coupon Applied</p>
                <p className="text-sm text-green-700 mt-1">{appliedCoupon.description}</p>
                <p className="text-xs text-green-600 mt-2">Code: {appliedCoupon.code}</p>
              </div>
            </div>
            <button
              onClick={handleRemove}
              className="p-1 hover:bg-green-100 rounded transition-colors"
            >
              <X size={18} className="text-green-600" />
            </button>
          </div>

          {/* Discount Amount */}
          <div className="mt-4 pt-4 border-t border-green-200">
            <div className="flex justify-between items-center">
              <span className="text-green-700 font-medium">You save</span>
              <span className="text-lg font-bold text-green-600">{formatPrice(discountAmount)}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Input Section */}
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                onKeyPress={handleKeyPress}
                placeholder="Enter coupon code"
                className="w-full pl-9 pr-4 py-3 bg-white border border-gray-300 rounded-lg text-sm font-medium outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
                disabled={isLoading}
              />
            </div>
            <button
              onClick={handleApplyCoupon}
              disabled={!couponCode.trim() || isLoading}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium text-sm"
            >
              {isLoading ? 'Applying...' : 'Apply'}
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertCircle size={16} className="text-red-600 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Hint */}
          <p className="text-xs text-gray-500 px-1">{getCouponHint()}</p>
        </div>
      )}
    </div>
  );
}
