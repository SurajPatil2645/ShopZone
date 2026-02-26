import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router';
import {
  Check,
  ChevronRight,
  CreditCard,
  MapPin,
  ShoppingBag,
  Shield,
  Lock,
  Truck,
  Zap,
  Tag,
} from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { useOrders } from '../../contexts/OrdersContext';
import { useCoupon } from '../../contexts/CouponContext';
import { formatPrice } from '../../utils/currency';
import { calculateFinalPrice } from '../../utils/couponUtils';
import CouponInput from './CouponInput';
import PaymentMethodSelector from './PaymentMethodSelector';

const STEPS = [
  { id: 1, label: 'Shipping', icon: MapPin },
  { id: 2, label: 'Payment', icon: CreditCard },
  { id: 3, label: 'Review', icon: ShoppingBag },
];

export default function Checkout() {
  const { cartItems, cartSubtotal, shippingCost, cartGrandTotal, clearCart } = useCart();
  const { user, isAuthenticated } = useAuth();
  const { addOrder } = useOrders();
  const { discountAmount, appliedCoupon } = useCoupon();
  const navigate = useNavigate();

  const finalTotal = calculateFinalPrice(cartSubtotal, discountAmount, shippingCost);

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-md w-full text-center">
          <div className="mb-6">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock size={32} className="text-indigo-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Login Required</h1>
            <p className="text-gray-600">You need to be logged in to proceed with checkout</p>
          </div>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Go to Login
            </button>
            <button
              onClick={() => navigate('/products')}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  const [currentStep, setCurrentStep] = useState(1);
  const [shippingData, setShippingData] = useState(null);
  const [paymentData, setPaymentData] = useState(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('upi');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const indianStates = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
    'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
    'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
    'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi'
  ];

  const shippingForm = useForm({
    defaultValues: {
      firstName: user?.name?.split(' ')[0] || '',
      lastName: user?.name?.split(' ')[1] || '',
      email: user?.email || '',
      phone: '',
      address: '',
      city: '',
      state: '',
      pinCode: '',
      country: 'India',
    },
  });

  const paymentForm = useForm({
    defaultValues: {
      cardName: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
    },
  });

  const handleShippingSubmit = (data) => {
    setShippingData(data);
    setCurrentStep(2);
  };

  const handlePaymentSubmit = (data) => {
    setPaymentData(data);
    setCurrentStep(3);
  };

  const handlePlaceOrder = async () => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1800));
    
    // Create order object
    const order = {
      items: cartItems,
      shippingData,
      paymentData,
      subtotal: cartSubtotal,
      shipping: shippingCost,
      total: cartGrandTotal,
      userId: user?.id,
    };
    
    // Add order to context
    const newOrder = addOrder(order);
    setOrderId(newOrder.id);
    clearCart();
    setOrderPlaced(true);
    setIsSubmitting(false);
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center px-4">
        <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
          <ShoppingBag size={36} className="text-indigo-300" />
        </div>
        <h2 className="text-gray-800 mb-2" style={{ fontWeight: 700 }}>Your cart is empty</h2>
        <p className="text-gray-500 text-sm mb-6">Add some products before checking out.</p>
        <button
          onClick={() => navigate('/products')}
          className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
          style={{ fontWeight: 600 }}
        >
          Shop Now
        </button>
      </div>
    );
  }

  if (orderPlaced) {
    return <OrderSuccess orderId={orderId} onContinue={() => navigate('/products')} />;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <h1 className="text-gray-900 mb-8" style={{ fontWeight: 700, fontSize: '1.75rem' }}>Checkout</h1>

      {/* Steps */}
      <div className="flex items-center mb-8">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          const done = currentStep > step.id;
          const active = currentStep === step.id;
          return (
            <div key={step.id} className="flex items-center flex-1">
              <div className="flex items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-lg ${
                    done
                      ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white'
                      : active
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-purple-500/40'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {done ? <Check size={18} /> : <Icon size={18} />}
                </div>
                <span
                  className={`text-sm hidden sm:block font-semibold ${
                    active ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600' : done ? 'text-emerald-600' : 'text-gray-400'
                  }`}
                  style={{ fontWeight: active || done ? 700 : 400 }}
                >
                  {step.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 mx-3 ${done ? 'bg-green-300' : 'bg-gray-200'}`} />
              )}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Forms */}
        <div className="lg:col-span-2">
          {currentStep === 1 && (
            <ShippingForm form={shippingForm} onSubmit={handleShippingSubmit} indianStates={indianStates} />
          )}
          {currentStep === 2 && (
            <div className="space-y-6">
              <PaymentMethodSelector
                selectedMethod={selectedPaymentMethod}
                onMethodChange={setSelectedPaymentMethod}
              />
              {selectedPaymentMethod === 'credit-card' && (
                <PaymentForm
                  form={paymentForm}
                  onSubmit={handlePaymentSubmit}
                  onBack={() => setCurrentStep(1)}
                />
              )}
              {selectedPaymentMethod !== 'credit-card' && (
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Zap size={18} className="text-indigo-600" />
                    <h2 className="text-gray-900 font-semibold">Ready to Proceed</h2>
                  </div>
                  <p className="text-gray-600 text-sm mb-6">
                    Click "Continue" to proceed with {selectedPaymentMethod === 'upi' ? 'UPI' : selectedPaymentMethod === 'net-banking' ? 'Net Banking' : selectedPaymentMethod === 'wallet' ? 'Digital Wallet' : selectedPaymentMethod === 'bnpl' ? 'BNPL' : 'Cash on Delivery'} payment.
                  </p>
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="w-full px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold flex items-center justify-center gap-2"
                  >
                    Continue to Review
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </div>
          )}
          {currentStep === 3 && (
            <ReviewStep
              shippingData={shippingData}
              paymentData={paymentData}
              cartItems={cartItems}
              cartSubtotal={cartSubtotal}
              shippingCost={shippingCost}
              cartGrandTotal={cartGrandTotal}
              onBack={() => setCurrentStep(2)}
              onPlaceOrder={handlePlaceOrder}
              isSubmitting={isSubmitting}
              selectedPaymentMethod={selectedPaymentMethod}
              discountAmount={discountAmount}
            />
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <OrderSummary
            cartItems={cartItems}
            cartSubtotal={cartSubtotal}
            shippingCost={shippingCost}
            cartGrandTotal={cartGrandTotal}
            discountAmount={discountAmount}
            appliedCoupon={appliedCoupon}
            showCouponInput={currentStep < 3}
          />
        </div>
      </div>
    </div>
  );
}

function FieldError({ message }) {
  if (!message) return null;
  return <p className="text-red-500 text-xs mt-1">{message}</p>;
}

function FormField({ label, error, required, children }) {
  return (
    <div>
      <label className="block text-sm text-gray-700 mb-1" style={{ fontWeight: 500 }}>
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
      <FieldError message={error} />
    </div>
  );
}

const inputClass =
  'w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all';

function ShippingForm({ form, onSubmit, indianStates }) {
  const { register, handleSubmit, formState: { errors } } = form;
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <div className="flex items-center gap-2 mb-5">
        <MapPin size={18} className="text-indigo-600" />
        <h2 className="text-gray-900" style={{ fontWeight: 600, fontSize: '1.1rem' }}>Shipping Information</h2>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <FormField label="First Name" error={errors.firstName?.message} required>
            <input
              {...register('firstName', { required: 'First name is required' })}
              className={inputClass}
              placeholder="John"
            />
          </FormField>
          <FormField label="Last Name" error={errors.lastName?.message} required>
            <input
              {...register('lastName', { required: 'Last name is required' })}
              className={inputClass}
              placeholder="Doe"
            />
          </FormField>
        </div>
        <FormField label="Email Address" error={errors.email?.message} required>
          <input
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email address' },
            })}
            type="email"
            className={inputClass}
            placeholder="john@example.com"
          />
        </FormField>
        <FormField label="Phone Number (10 digits)" error={errors.phone?.message} required>
          <input
            {...register('phone', {
              required: 'Phone is required',
              pattern: { value: /^\d{10}$/, message: 'Please enter a valid 10-digit Indian phone number' },
            })}
            type="tel"
            className={inputClass}
            placeholder="9876543210"
            maxLength="10"
          />
        </FormField>
        <FormField label="Street Address" error={errors.address?.message} required>
          <input
            {...register('address', { required: 'Address is required' })}
            className={inputClass}
            placeholder="123 Main Street, Apt 4B"
          />
        </FormField>
        <div className="grid grid-cols-2 gap-4">
          <FormField label="City" error={errors.city?.message} required>
            <input
              {...register('city', { required: 'City is required' })}
              className={inputClass}
              placeholder="Mumbai"
            />
          </FormField>
          <FormField label="State" error={errors.state?.message} required>
            <select {...register('state', { required: 'State is required' })} className={inputClass}>
              <option value="">Select State</option>
              {indianStates.map(state => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </FormField>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <FormField label="PIN Code (6 digits)" error={errors.pinCode?.message} required>
            <input
              {...register('pinCode', {
                required: 'PIN code is required',
                pattern: { value: /^\d{6}$/, message: 'Please enter a valid 6-digit PIN code' },
              })}
              className={inputClass}
              placeholder="400001"
              maxLength="6"
            />
          </FormField>
          <FormField label="Country" error={errors.country?.message} required>
            <select {...register('country', { required: true })} className={inputClass}>
              <option value="India">India</option>
            </select>
          </FormField>
        </div>
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors mt-2"
          style={{ fontWeight: 600 }}
        >
          Continue to Payment <ChevronRight size={16} />
        </button>
      </form>
    </div>
  );
}

function formatCardNumber(value) {
  return value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(value) {
  const clean = value.replace(/\D/g, '').slice(0, 4);
  if (clean.length >= 3) return clean.slice(0, 2) + '/' + clean.slice(2);
  return clean;
}

function PaymentForm({ form, onSubmit, onBack }) {
  const { register, handleSubmit, setValue, watch, formState: { errors } } = form;
  const cardNumber = watch('cardNumber', '');

  const handleCardNumberChange = (e) => {
    setValue('cardNumber', formatCardNumber(e.target.value));
  };

  const handleExpiryChange = (e) => {
    setValue('expiryDate', formatExpiry(e.target.value));
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6">
      <div className="flex items-center gap-2 mb-5">
        <CreditCard size={18} className="text-indigo-600" />
        <h2 className="text-gray-900" style={{ fontWeight: 600, fontSize: '1.1rem' }}>Payment Information</h2>
      </div>

      {/* Security badge */}
      <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-100 rounded-lg mb-5">
        <Shield size={14} className="text-green-600 shrink-0" />
        <p className="text-xs text-green-700">
          <span style={{ fontWeight: 600 }}>Secure payment.</span> This is a demo — no real charges will be made.
        </p>
      </div>

      {/* Card preview */}
      <div className="rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 p-5 text-white mb-6">
        <div className="flex justify-between items-start mb-8">
          <div className="w-10 h-7 bg-amber-400 rounded opacity-90" />
          <Lock size={16} className="opacity-70" />
        </div>
        <p className="font-mono text-lg tracking-widest mb-3">
          {cardNumber || '•••• •••• •••• ••••'}
        </p>
        <div className="flex justify-between text-xs opacity-80">
          <span>{watch('cardName') || 'CARD HOLDER'}</span>
          <span>{watch('expiryDate') || 'MM/YY'}</span>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField label="Name on Card" error={errors.cardName?.message} required>
          <input
            {...register('cardName', { required: 'Name on card is required' })}
            className={inputClass}
            placeholder="John Doe"
            style={{ textTransform: 'uppercase' }}
          />
        </FormField>
        <FormField label="Card Number" error={errors.cardNumber?.message} required>
          <input
            {...register('cardNumber', {
              required: 'Card number is required',
              validate: (v) => v.replace(/\s/g, '').length === 16 || 'Must be 16 digits',
            })}
            className={`${inputClass} font-mono`}
            placeholder="1234 5678 9012 3456"
            onChange={handleCardNumberChange}
          />
        </FormField>
        <div className="grid grid-cols-2 gap-4">
          <FormField label="Expiry Date" error={errors.expiryDate?.message} required>
            <input
              {...register('expiryDate', {
                required: 'Expiry date is required',
                pattern: { value: /^\d{2}\/\d{2}$/, message: 'Use MM/YY format' },
              })}
              className={inputClass}
              placeholder="MM/YY"
              onChange={handleExpiryChange}
            />
          </FormField>
          <FormField label="CVV" error={errors.cvv?.message} required>
            <input
              {...register('cvv', {
                required: 'CVV is required',
                pattern: { value: /^\d{3,4}$/, message: 'Invalid CVV' },
              })}
              className={inputClass}
              placeholder="•••"
              maxLength={4}
              type="password"
            />
          </FormField>
        </div>
        <div className="flex gap-3 mt-2">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors text-sm"
            style={{ fontWeight: 500 }}
          >
            Back
          </button>
          <button
            type="submit"
            className="flex-2 flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
            style={{ fontWeight: 600 }}
          >
            Review Order <ChevronRight size={16} />
          </button>
        </div>
      </form>
    </div>
  );
}

function ReviewStep({ shippingData, paymentData, cartItems, cartSubtotal, shippingCost, cartGrandTotal, onBack, onPlaceOrder, isSubmitting, selectedPaymentMethod, discountAmount }) {
  const maskedCard = paymentData?.cardNumber
    ? '•••• •••• •••• ' + paymentData.cardNumber.replace(/\s/g, '').slice(-4)
    : '••••';

  const getPaymentMethodName = (method) => {
    const names = {
      'upi': 'UPI Payment',
      'credit-card': 'Credit/Debit Card',
      'net-banking': 'Net Banking',
      'wallet': 'Digital Wallet',
      'bnpl': 'Buy Now Pay Later',
      'cod': 'Cash on Delivery',
    };
    return names[method] || method;
  };

  return (
    <div className="space-y-4">
      {/* Shipping summary */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Truck size={16} className="text-indigo-600" />
            <h3 className="text-gray-800" style={{ fontWeight: 600 }}>Shipping to</h3>
          </div>
        </div>
        {shippingData && (
          <div className="text-sm text-gray-600 space-y-0.5">
            <p style={{ fontWeight: 500 }}>{shippingData.firstName} {shippingData.lastName}</p>
            <p>{shippingData.address}</p>
            <p>{shippingData.city}, {shippingData.state} {shippingData.zipCode}</p>
            <p>{shippingData.email} · {shippingData.phone}</p>
          </div>
        )}
      </div>

      {/* Payment summary */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <div className="flex items-center gap-2 mb-3">
          <CreditCard size={16} className="text-indigo-600" />
          <h3 className="text-gray-800" style={{ fontWeight: 600 }}>Payment Method</h3>
        </div>
        <p className="text-sm text-gray-600">
          <span style={{ fontWeight: 500 }}>{getPaymentMethodName(selectedPaymentMethod)}</span>
          {selectedPaymentMethod === 'credit-card' && ` — ${maskedCard}`}
        </p>
      </div>

      {/* Items */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5">
        <h3 className="text-gray-800 mb-3" style={{ fontWeight: 600 }}>Order Items ({cartItems.length})</h3>
        <div className="space-y-3 max-h-60 overflow-y-auto">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-50 rounded-lg overflow-hidden shrink-0">
                <img src={item.image} alt={item.title} className="w-full h-full object-contain p-1" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-700 truncate" style={{ fontWeight: 500 }}>{item.title}</p>
                <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
              </div>
              <span className="text-sm text-gray-800" style={{ fontWeight: 600 }}>
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 transition-colors text-sm"
          style={{ fontWeight: 500 }}
        >
          Back
        </button>
        <button
          onClick={onPlaceOrder}
          disabled={isSubmitting}
          className="flex-2 flex items-center justify-center gap-2 px-8 py-3 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-xl hover:shadow-lg hover:shadow-green-500/40 transition-all disabled:opacity-70 transform hover:scale-105"
          style={{ fontWeight: 600 }}
        >
          {isSubmitting ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Check size={16} /> Place Order · {formatPrice(cartGrandTotal)}
            </>
          )}
        </button>
      </div>
    </div>
  );
}

function OrderSummary({ cartItems, cartSubtotal, shippingCost, cartGrandTotal, discountAmount, appliedCoupon, showCouponInput = true }) {
  const finalTotal = calculateFinalPrice(cartSubtotal, discountAmount, shippingCost);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 sticky top-20">
      <h3 className="text-gray-900 mb-4" style={{ fontWeight: 600 }}>Order Summary</h3>
      
      {/* Coupon Input */}
      {showCouponInput && (
        <div className="mb-4 pb-4 border-b border-gray-100">
          <CouponInput subtotal={cartSubtotal} />
        </div>
      )}
      <div className="space-y-2 max-h-56 overflow-y-auto mb-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center gap-2.5">
            <div className="relative shrink-0">
              <div className="w-10 h-10 bg-gray-50 rounded-lg overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-contain p-1" />
              </div>
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-indigo-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                {item.quantity}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-gray-700 line-clamp-1" style={{ fontWeight: 500 }}>{item.title}</p>
            </div>
            <span className="text-xs text-gray-800 shrink-0" style={{ fontWeight: 600 }}>
              {formatPrice(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>
      <div className="border-t border-gray-100 pt-3 space-y-2 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>{formatPrice(cartSubtotal)}</span>
        </div>
        {discountAmount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Discount</span>
            <span style={{ fontWeight: 600 }}>-{formatPrice(discountAmount)}</span>
          </div>
        )}
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span className={shippingCost === 0 ? 'text-green-600 font-semibold' : ''}>
            {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
          </span>
        </div>
        <div className="flex justify-between text-gray-900 pt-2 border-t border-gray-100">
          <span style={{ fontWeight: 700 }}>Total</span>
          <span style={{ fontWeight: 700, fontSize: '1.05rem' }} className="text-indigo-600">
            {formatPrice(finalTotal)}
          </span>
        </div>
      </div>
    </div>
  );
}

function OrderSuccess({ orderId, onContinue }) {
  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <Check size={44} className="text-green-500" strokeWidth={2.5} />
      </div>
      <h1 className="text-gray-900 mb-2" style={{ fontWeight: 700, fontSize: '1.75rem' }}>Order Placed!</h1>
      <p className="text-gray-500 mb-4">
        Thank you for your purchase. Your order has been confirmed.
      </p>
      <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-50 rounded-xl mb-8">
        <ShoppingBag size={16} className="text-indigo-600" />
        <span className="text-indigo-600 text-sm" style={{ fontWeight: 600 }}>Order #{orderId}</span>
      </div>
      <div className="bg-white border border-gray-100 rounded-2xl p-5 mb-6 text-left space-y-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-50 rounded-full flex items-center justify-center">
            <Check size={14} className="text-indigo-600" />
          </div>
          <div>
            <p className="text-sm text-gray-800" style={{ fontWeight: 500 }}>Order Confirmed</p>
            <p className="text-xs text-gray-400">We've received your order</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gray-50 rounded-full flex items-center justify-center">
            <Truck size={14} className="text-gray-400" />
          </div>
          <div>
            <p className="text-sm text-gray-500" style={{ fontWeight: 500 }}>Processing & Shipping</p>
            <p className="text-xs text-gray-400">Estimated 3-5 business days</p>
          </div>
        </div>
      </div>
      <button
        onClick={onContinue}
        className="w-full py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
        style={{ fontWeight: 600 }}
      >
        Continue Shopping
      </button>
    </div>
  );
}
