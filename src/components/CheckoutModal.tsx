import React, { useState } from 'react';
import { X, CreditCard, QrCode, Banknote, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ShippingDetails, PaymentMethod, Order } from '../types';
import { useToast } from '../context/ToastContext';
import confetti from 'canvas-confetti';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    items,
    subtotal,
    discount,
    shipping,
    total,
    clearCart,
    setLastCompletedOrder,
  } = useCart();

  const { showToast } = useToast();

  const [step, setStep] = useState<'shipping' | 'payment'>('shipping');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [shippingDetails, setShippingDetails] = useState<ShippingDetails>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: 'Ooty / Nilgiris',
    state: 'Tamil Nadu',
    pincode: '643001',
    landmark: '',
    deliveryNotes: '',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');

  if (!isCheckoutOpen) return null;

  const handlePincodeChange = (pin: string) => {
    setShippingDetails(prev => ({ ...prev, pincode: pin }));
    if (pin.startsWith('643')) {
      setShippingDetails(prev => ({ ...prev, city: 'Ooty / Nilgiris', state: 'Tamil Nadu' }));
    } else if (pin.startsWith('641')) {
      setShippingDetails(prev => ({ ...prev, city: 'Coimbatore', state: 'Tamil Nadu' }));
    } else if (pin.startsWith('600')) {
      setShippingDetails(prev => ({ ...prev, city: 'Chennai', state: 'Tamil Nadu' }));
    } else if (pin.startsWith('625')) {
      setShippingDetails(prev => ({ ...prev, city: 'Madurai', state: 'Tamil Nadu' }));
    } else if (pin.startsWith('560')) {
      setShippingDetails(prev => ({ ...prev, city: 'Bengaluru', state: 'Karnataka' }));
    }
  };

  const validateShipping = () => {
    if (!shippingDetails.fullName.trim()) {
      showToast('Please enter your full name', { type: 'error' });
      return false;
    }
    if (!shippingDetails.phone.trim() || shippingDetails.phone.length < 10) {
      showToast('Please enter a valid 10-digit mobile number', { type: 'error' });
      return false;
    }
    if (!shippingDetails.address.trim()) {
      showToast('Please enter your street address', { type: 'error' });
      return false;
    }
    if (!shippingDetails.pincode.trim() || shippingDetails.pincode.length < 6) {
      showToast('Please enter a valid 6-digit PIN code', { type: 'error' });
      return false;
    }
    return true;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateShipping()) {
      setStep('payment');
    }
  };

  const handlePlaceOrder = () => {
    setIsSubmitting(true);

    setTimeout(() => {
      const orderId = 'NIL-' + Math.floor(100000 + Math.random() * 900000);
      const deliveryDate = new Date();
      deliveryDate.setDate(deliveryDate.getDate() + 3);

      const newOrder: Order = {
        orderId,
        createdAt: new Date().toISOString(),
        items: [...items],
        subtotal,
        discount,
        shipping,
        total,
        shippingDetails,
        paymentMethod,
        status: 'Baking Fresh',
        estimatedDelivery: deliveryDate.toLocaleDateString('en-IN', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      };

      setLastCompletedOrder(newOrder);
      clearCart();
      setIsSubmitting(false);
      setIsCheckoutOpen(false);

      // Trigger celebratory confetti
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3B241C', '#C69A55', '#70452F', '#A87952'],
      });

      showToast('Order Placed Successfully!', {
        description: `Order ${orderId} is being prepared in our Ooty oven`,
        type: 'success',
      });
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="fixed inset-0"
        onClick={() => !isSubmitting && setIsCheckoutOpen(false)}
      />

      <div className="relative z-10 bg-[#FFF9F0] w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-[#C69A55]/40 flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="p-5 bg-[#F7EBD7] border-b border-[#A87952]/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#3B241C] text-[#C69A55] flex items-center justify-center text-lg shadow-sm">
              ✨
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-[#3B241C]">
                Complete Your Nilgiri Bakery Order
              </h3>
              <p className="text-xs text-[#70452F]">
                {step === 'shipping' ? 'Step 1 of 2: Shipping Destination' : 'Step 2 of 2: Payment Method'}
              </p>
            </div>
          </div>

          <button
            onClick={() => !isSubmitting && setIsCheckoutOpen(false)}
            className="p-2 text-[#70452F] hover:text-[#3B241C] hover:bg-[#FFF9F0] rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stepper Indicator */}
        <div className="bg-[#FFF9F0] px-6 py-2.5 border-b border-[#A87952]/15 flex items-center justify-center gap-8 text-xs font-bold">
          <div className={`flex items-center gap-2 ${step === 'shipping' ? 'text-[#3B241C]' : 'text-emerald-700'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
              step === 'shipping' ? 'bg-[#3B241C] text-[#FFF9F0]' : 'bg-emerald-600 text-white'
            }`}>
              {step === 'shipping' ? '1' : '✓'}
            </span>
            <span>Delivery Address</span>
          </div>

          <div className="w-12 h-0.5 bg-[#A87952]/30" />

          <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-[#3B241C]' : 'text-[#A87952]'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
              step === 'payment' ? 'bg-[#3B241C] text-[#FFF9F0]' : 'bg-[#A87952]/30 text-[#70452F]'
            }`}>
              2
            </span>
            <span>Payment</span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'shipping' ? (
            <form onSubmit={handleNextStep} id="shipping-form" className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#3B241C] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Senthil Kumar"
                    value={shippingDetails.fullName}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, fullName: e.target.value })}
                    className="w-full bg-[#F7EBD7] text-xs text-[#3B241C] p-3 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B241C] mb-1">
                    Mobile Number * (For Delivery Updates)
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 9876543210"
                    value={shippingDetails.phone}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, phone: e.target.value })}
                    className="w-full bg-[#F7EBD7] text-xs text-[#3B241C] p-3 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3B241C] mb-1">
                  Email Address (For Invoice & Tracking)
                </label>
                <input
                  type="email"
                  placeholder="senthil@example.com"
                  value={shippingDetails.email}
                  onChange={(e) => setShippingDetails({ ...shippingDetails, email: e.target.value })}
                  className="w-full bg-[#F7EBD7] text-xs text-[#3B241C] p-3 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3B241C] mb-1">
                  House / Flat / Street Address *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="e.g. No. 42, Nilgiri Tea Estate Road, Near Botanical Garden Gate"
                  value={shippingDetails.address}
                  onChange={(e) => setShippingDetails({ ...shippingDetails, address: e.target.value })}
                  className="w-full bg-[#F7EBD7] text-xs text-[#3B241C] p-3 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55] resize-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#3B241C] mb-1">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="643001"
                    value={shippingDetails.pincode}
                    onChange={(e) => handlePincodeChange(e.target.value)}
                    className="w-full bg-[#F7EBD7] text-xs font-mono font-bold text-[#3B241C] p-3 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B241C] mb-1">
                    City / Town
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingDetails.city}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, city: e.target.value })}
                    className="w-full bg-[#F7EBD7] text-xs text-[#3B241C] p-3 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B241C] mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingDetails.state}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, state: e.target.value })}
                    className="w-full bg-[#F7EBD7] text-xs text-[#3B241C] p-3 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#3B241C] mb-1">
                  Landmark / Baker's Special Instruction (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Please leave with security / pack extra carefully for journey"
                  value={shippingDetails.deliveryNotes}
                  onChange={(e) => setShippingDetails({ ...shippingDetails, deliveryNotes: e.target.value })}
                  className="w-full bg-[#F7EBD7] text-xs text-[#3B241C] p-3 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                />
              </div>
            </form>
          ) : (
            <div className="space-y-6">
              {/* Payment Methods */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#A87952] mb-3">
                  Choose Payment Option
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  
                  {/* UPI / GPay / PhonePe */}
                  <label
                    onClick={() => setPaymentMethod('upi')}
                    className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'upi'
                        ? 'bg-[#3B241C] text-[#FFF9F0] border-[#C69A55] shadow-md'
                        : 'bg-[#F7EBD7] text-[#3B241C] border-[#A87952]/30 hover:border-[#C69A55]'
                    }`}
                  >
                    <div className="p-2 rounded-xl bg-[#FFF9F0] text-[#3B241C] shrink-0">
                      <QrCode className="w-5 h-5 text-[#C69A55]" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-sm">UPI Instant Pay</span>
                        <span className="text-[10px] bg-emerald-600 text-white font-bold px-1.5 rounded">Fastest</span>
                      </div>
                      <p className={`text-xs mt-0.5 ${paymentMethod === 'upi' ? 'text-[#F7EBD7]/80' : 'text-[#70452F]'}`}>
                        Google Pay, PhonePe, Paytm or Any UPI ID
                      </p>
                    </div>
                  </label>

                  {/* Cards */}
                  <label
                    onClick={() => setPaymentMethod('card')}
                    className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'bg-[#3B241C] text-[#FFF9F0] border-[#C69A55] shadow-md'
                        : 'bg-[#F7EBD7] text-[#3B241C] border-[#A87952]/30 hover:border-[#C69A55]'
                    }`}
                  >
                    <div className="p-2 rounded-xl bg-[#FFF9F0] text-[#3B241C] shrink-0">
                      <CreditCard className="w-5 h-5 text-[#C69A55]" />
                    </div>
                    <div>
                      <span className="font-bold text-sm">Debit / Credit Card</span>
                      <p className={`text-xs mt-0.5 ${paymentMethod === 'card' ? 'text-[#F7EBD7]/80' : 'text-[#70452F]'}`}>
                        Visa, MasterCard, RuPay with 256-bit bank encryption
                      </p>
                    </div>
                  </label>

                  {/* Cash on Delivery */}
                  <label
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'bg-[#3B241C] text-[#FFF9F0] border-[#C69A55] shadow-md'
                        : 'bg-[#F7EBD7] text-[#3B241C] border-[#A87952]/30 hover:border-[#C69A55]'
                    }`}
                  >
                    <div className="p-2 rounded-xl bg-[#FFF9F0] text-[#3B241C] shrink-0">
                      <Banknote className="w-5 h-5 text-[#C69A55]" />
                    </div>
                    <div>
                      <span className="font-bold text-sm">Cash on Delivery</span>
                      <p className={`text-xs mt-0.5 ${paymentMethod === 'cod' ? 'text-[#F7EBD7]/80' : 'text-[#70452F]'}`}>
                        Pay cash or UPI at your doorstep upon arrival
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* UPI Mock Preview */}
              {paymentMethod === 'upi' && (
                <div className="p-4 rounded-2xl bg-[#F7EBD7] border border-[#C69A55]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-16 bg-white p-1 rounded-xl shadow-sm flex items-center justify-center font-mono text-[9px] text-center border border-[#A87952]/30">
                      [UPI QR MOCK<br />SCAN & PAY]
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#3B241C]">Nilgiri Varkey UPI: varkey@upi</p>
                      <p className="text-[11px] text-[#70452F]">Instant verified bank confirmation</p>
                    </div>
                  </div>
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1.5 rounded-full border border-emerald-300">
                    ✓ Verified Merchant
                  </span>
                </div>
              )}

              {/* Order Quick Review */}
              <div className="p-4 rounded-2xl bg-[#F7EBD7]/60 border border-[#A87952]/20">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#A87952] mb-2">
                  Order Summary ({items.length} items)
                </h4>
                <div className="max-h-28 overflow-y-auto space-y-1.5 pr-2 divide-y divide-[#A87952]/10 text-xs">
                  {items.map((it) => (
                    <div key={it.product.id} className="pt-1.5 flex justify-between items-center text-[#3B241C]">
                      <span>{it.quantity} × {it.product.name}</span>
                      <span className="font-bold">₹{it.product.price * it.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-5 bg-[#F7EBD7] border-t border-[#A87952]/20 flex items-center justify-between">
          {step === 'shipping' ? (
            <>
              <button
                type="button"
                onClick={() => setIsCheckoutOpen(false)}
                className="text-xs font-bold text-[#70452F] hover:text-[#3B241C]"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="shipping-form"
                className="flex items-center gap-2 bg-[#3B241C] hover:bg-[#70452F] text-[#FFF9F0] px-6 py-3 rounded-xl font-bold text-xs shadow-warm transition-all"
              >
                <span>Continue to Payment</span>
                <ArrowRight className="w-4 h-4 text-[#C69A55]" />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setStep('shipping')}
                className="flex items-center gap-1.5 text-xs font-bold text-[#70452F] hover:text-[#3B241C]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Address</span>
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={handlePlaceOrder}
                className="flex items-center gap-2 bg-[#C69A55] hover:bg-[#A87952] text-[#3B241C] hover:text-[#FFF9F0] px-7 py-3 rounded-xl font-bold text-xs shadow-golden transition-all disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-[#3B241C] border-t-transparent rounded-full animate-spin" />
                    <span>Booking Fresh Oven Batch...</span>
                  </span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Confirm & Pay ₹{total}</span>
                  </>
                )}
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
};
