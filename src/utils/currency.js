// Currency conversion and formatting utility for Indian Rupees

const USD_TO_INR = 83; // Approximate conversion rate

export const convertToINR = (usdPrice) => {
  if (!usdPrice) return 0;
  return Math.round(usdPrice * USD_TO_INR);
};

export const formatPrice = (price) => {
  if (!price && price !== 0) return '₹0';
  const priceNum = typeof price === 'string' ? parseFloat(price) : price;
  return `₹${priceNum.toLocaleString('en-IN')}`;
};

export const formatPriceWithDecimal = (price) => {
  if (!price && price !== 0) return '₹0.00';
  const priceNum = typeof price === 'string' ? parseFloat(price) : price;
  return `₹${priceNum.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};

export const getCurrencySymbol = () => '₹';
