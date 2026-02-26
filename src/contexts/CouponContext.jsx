import { createContext, useContext, useState, useCallback } from 'react';
import { AVAILABLE_COUPONS } from '../data/coupons';

const CouponContext = createContext();

export function useCoupon() {
  const context = useContext(CouponContext);
  if (!context) {
    throw new Error('useCoupon must be used within CouponProvider');
  }
  return context;
}

export function CouponProvider({ children }) {
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [error, setError] = useState('');

  const validateAndApplyCoupon = useCallback((code, subtotal) => {
    setError('');
    
    // Find coupon
    const coupon = AVAILABLE_COUPONS.find(c => c.code === code.toUpperCase());
    
    if (!coupon) {
      setError('Invalid coupon code');
      return false;
    }

    if (!coupon.isActive) {
      setError('This coupon is no longer active');
      return false;
    }

    if (subtotal < coupon.minAmount) {
      setError(`Minimum purchase amount of ₹${coupon.minAmount} required`);
      return false;
    }

    // Calculate discount
    let discount = 0;
    if (coupon.type === 'percentage') {
      discount = Math.floor((subtotal * coupon.value) / 100);
      // Cap discount if maxDiscount is set
      if (coupon.maxDiscount) {
        discount = Math.min(discount, coupon.maxDiscount);
      }
    } else if (coupon.type === 'fixed') {
      discount = coupon.value;
    }

    setAppliedCoupon(coupon);
    setDiscountAmount(discount);
    return true;
  }, []);

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    setDiscountAmount(0);
    setError('');
  }, []);

  const clearError = useCallback(() => {
    setError('');
  }, []);

  return (
    <CouponContext.Provider
      value={{
        appliedCoupon,
        discountAmount,
        error,
        validateAndApplyCoupon,
        removeCoupon,
        clearError,
      }}
    >
      {children}
    </CouponContext.Provider>
  );
}
