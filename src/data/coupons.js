export const AVAILABLE_COUPONS = [
  {
    code: 'FIRSTBUY',
    description: 'First purchase discount',
    type: 'percentage',
    value: 20,
    minAmount: 999,
    maxDiscount: null,
    isActive: true,
    validUntil: '2025-12-31',
  },
  {
    code: 'WELCOME10',
    description: 'Welcome to IndiaStore',
    type: 'percentage',
    value: 10,
    minAmount: 500,
    maxDiscount: null,
    isActive: true,
    validUntil: '2025-12-31',
  },
  {
    code: 'SAVE50',
    description: 'Save ₹50 on purchases',
    type: 'fixed',
    value: 50,
    minAmount: 1000,
    maxDiscount: null,
    isActive: true,
    validUntil: '2025-12-31',
  },
  {
    code: 'FREESHIP',
    description: 'Free shipping on orders',
    type: 'fixed',
    value: 100,
    minAmount: 500,
    maxDiscount: 100,
    isActive: true,
    validUntil: '2025-12-31',
  },
  {
    code: 'WEEKEND20',
    description: 'Weekend special - 20% off',
    type: 'percentage',
    value: 20,
    minAmount: 1500,
    maxDiscount: 500,
    isActive: true,
    validUntil: '2025-12-31',
  },
  {
    code: 'SAVE999',
    description: 'Special ₹999 off',
    type: 'fixed',
    value: 999,
    minAmount: 5000,
    maxDiscount: null,
    isActive: true,
    validUntil: '2025-12-31',
  },
  {
    code: 'STUDENT15',
    description: 'Student discount - 15% off',
    type: 'percentage',
    value: 15,
    minAmount: 0,
    maxDiscount: null,
    isActive: true,
    validUntil: '2025-12-31',
  },
  {
    code: 'REFER100',
    description: 'Referral bonus - ₹100 credit',
    type: 'fixed',
    value: 100,
    minAmount: 0,
    maxDiscount: null,
    isActive: true,
    validUntil: '2025-12-31',
  },
];

export function getCouponHint() {
  const codes = AVAILABLE_COUPONS
    .filter(c => c.isActive)
    .map(c => c.code)
    .slice(0, 3);
  
  return `Try codes: ${codes.join(', ')}`;
}
