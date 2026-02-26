import { useState } from 'react';
import { Wallet, Smartphone, Building2, Truck, Percent, CreditCard, TrendingUp } from 'lucide-react';

export const PAYMENT_METHODS = [
  {
    id: 'upi',
    name: 'UPI',
    description: 'Google Pay, PhonePe, Paytm, BHIM',
    icon: Smartphone,
    color: 'from-purple-500 to-indigo-500',
    badge: 'Popular',
  },
  {
    id: 'credit-card',
    name: 'Credit/Debit Card',
    description: 'Visa, Mastercard, RuPay',
    icon: CreditCard,
    color: 'from-blue-500 to-cyan-500',
    badge: null,
  },
  {
    id: 'net-banking',
    name: 'Net Banking',
    description: 'All major Indian banks',
    icon: Building2,
    color: 'from-green-500 to-emerald-500',
    badge: null,
  },
  {
    id: 'wallet',
    name: 'Digital Wallets',
    description: 'PhonePe, Google Pay, Amazon Pay, Mobikwik',
    icon: Wallet,
    color: 'from-yellow-500 to-orange-500',
    badge: 'Fast',
  },
  {
    id: 'bnpl',
    name: 'Buy Now Pay Later',
    description: 'Flexipay, ICICI POL, Lazypay',
    icon: TrendingUp,
    color: 'from-pink-500 to-rose-500',
    badge: '4 Months EMI',
  },
  {
    id: 'cod',
    name: 'Cash on Delivery',
    description: 'Pay when your order arrives',
    icon: Truck,
    color: 'from-gray-500 to-slate-500',
    badge: 'Safe',
  },
];

export default function PaymentMethodSelector({ selectedMethod, onMethodChange }) {
  const [expandedMethod, setExpandedMethod] = useState(null);

  return (
    <div className="space-y-4">
      <h3 className="font-bold text-gray-900 text-base">Select Payment Method</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {PAYMENT_METHODS.map((method) => {
          const IconComponent = method.icon;
          const isSelected = selectedMethod === method.id;

          return (
            <button
              key={method.id}
              onClick={() => {
                onMethodChange(method.id);
                setExpandedMethod(method.id);
              }}
              className={`relative p-4 rounded-xl border-2 transition-all text-left group ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-50 shadow-md'
                  : 'border-gray-200 bg-white hover:border-indigo-300 hover:shadow-md'
              }`}
            >
              {/* Background gradient */}
              <div className={`absolute -inset-0.5 bg-gradient-to-br ${method.color} opacity-0 rounded-xl blur ${isSelected ? 'opacity-5' : ''} group-hover:opacity-5 transition-opacity`} />

              {/* Content */}
              <div className="relative">
                {/* Icon */}
                <div className={`w-10 h-10 rounded-lg mb-3 flex items-center justify-center bg-gradient-to-br ${method.color}`}>
                  <IconComponent size={20} className="text-white" />
                </div>

                {/* Badge */}
                {method.badge && (
                  <div className="absolute -top-2 -right-2 px-2 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full">
                    {method.badge}
                  </div>
                )}

                {/* Text */}
                <p className={`font-semibold text-sm ${isSelected ? 'text-indigo-900' : 'text-gray-900'}`}>
                  {method.name}
                </p>
                <p className={`text-xs mt-1 ${isSelected ? 'text-indigo-700' : 'text-gray-600'}`}>
                  {method.description}
                </p>

                {/* Selection indicator */}
                {isSelected && (
                  <div className="absolute top-3 right-3 w-5 h-5 bg-indigo-600 rounded-full border-2 border-white flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Method Details */}
      {selectedMethod && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-xl">
          <div className="flex gap-3">
            <Percent size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-blue-900">
                {selectedMethod === 'upi' && 'Instant payment via UPI'}
                {selectedMethod === 'credit-card' && 'Secure credit/debit card payment'}
                {selectedMethod === 'net-banking' && 'Bank transfer with buyer protection'}
                {selectedMethod === 'wallet' && 'Fast payment using digital wallets'}
                {selectedMethod === 'bnpl' && 'Split your payment in 4 interest-free installments'}
                {selectedMethod === 'cod' && 'No prepayment needed. Pay upon delivery'}
              </p>
              <p className="text-xs text-blue-700 mt-1">
                {selectedMethod === 'upi' && 'Works with any UPI-enabled app'}
                {selectedMethod === 'credit-card' && 'Safe and encrypted transaction'}
                {selectedMethod === 'net-banking' && 'Direct bank payment'}
                {selectedMethod === 'wallet' && 'Cashback available on some platforms'}
                {selectedMethod === 'bnpl' && 'No hidden charges, transparent pricing'}
                {selectedMethod === 'cod' && 'Additional ₹40 processing fee may apply'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
