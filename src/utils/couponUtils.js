export function formatCouponCode(code) {
  return code.toUpperCase().trim();
}

export function calculateFinalPrice(subtotal, discount, shipping = 0) {
  const total = Math.max(0, subtotal - discount + shipping);
  return Math.round(total);
}

export function getSavingsPercentage(subtotal, discount) {
  if (subtotal === 0) return 0;
  return Math.round((discount / subtotal) * 100);
}

export function getCouponBadgeColor(couponType) {
  if (couponType === 'percentage') return 'bg-green-100 text-green-700';
  if (couponType === 'fixed') return 'bg-blue-100 text-blue-700';
  return 'bg-gray-100 text-gray-700';
}

export function getCouponBadgeIcon(couponType) {
  if (couponType === 'percentage') return '%';
  if (couponType === 'fixed') return '₹';
  return '•';
}
