import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CreditCard, QrCode, Banknote, ShieldCheck, Truck, Sparkles, MapPin, CheckCircle2, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { ShippingDetails, PaymentMethod, Order } from '../types';
import { useToast } from '../context/ToastContext';
import confetti from 'canvas-confetti';

interface CheckoutPageProps {
  onBack?: () => void;
  onOrderSuccess?: (order: Order) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onBack, onOrderSuccess }) => {
  const navigate = useNavigate();
  const {
    items,
    subtotal,
    discount,
    shipping,
    total,
    clearCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const handleBackToHome = () => {
    if (onBack) {
      onBack();
    } else {
      navigate('/');
    }
  };

  const { showToast } = useToast();

  const [step, setStep] = useState<'shipping' | 'payment'>('shipping');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [couponInput, setCouponInput] = useState('');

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

  const handlePincodeChange = (pin: string) => {
    setShippingDetails((prev) => ({ ...prev, pincode: pin }));
    if (pin.startsWith('643')) {
      setShippingDetails((prev) => ({ ...prev, city: 'Ooty / Nilgiris', state: 'Tamil Nadu' }));
    } else if (pin.startsWith('641') || pin.startsWith('642')) {
      setShippingDetails((prev) => ({ ...prev, city: 'Coimbatore', state: 'Tamil Nadu' }));
    } else if (pin.startsWith('600') || pin.startsWith('601') || pin.startsWith('602') || pin.startsWith('603')) {
      setShippingDetails((prev) => ({ ...prev, city: 'Chennai', state: 'Tamil Nadu' }));
    } else if (pin.startsWith('625')) {
      setShippingDetails((prev) => ({ ...prev, city: 'Madurai', state: 'Tamil Nadu' }));
    } else if (pin.startsWith('620')) {
      setShippingDetails((prev) => ({ ...prev, city: 'Tiruchirappalli', state: 'Tamil Nadu' }));
    } else if (pin.startsWith('627')) {
      setShippingDetails((prev) => ({ ...prev, city: 'Tirunelveli', state: 'Tamil Nadu' }));
    } else if (pin.startsWith('636')) {
      setShippingDetails((prev) => ({ ...prev, city: 'Salem', state: 'Tamil Nadu' }));
    } else if (pin.startsWith('638')) {
      setShippingDetails((prev) => ({ ...prev, city: 'Erode', state: 'Tamil Nadu' }));
    } else if (pin.startsWith('560')) {
      setShippingDetails((prev) => ({ ...prev, city: 'Bengaluru', state: 'Karnataka' }));
    } else if (pin.startsWith('500')) {
      setShippingDetails((prev) => ({ ...prev, city: 'Hyderabad', state: 'Telangana' }));
    } else if (pin.startsWith('682')) {
      setShippingDetails((prev) => ({ ...prev, city: 'Kochi', state: 'Kerala' }));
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
      showToast('Please enter your delivery street address', { type: 'error' });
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
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      applyCoupon(couponInput);
      setCouponInput('');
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

      clearCart();
      setIsSubmitting(false);

      // Save to localStorage so order success page can load directly via URL
      try {
        localStorage.setItem(`order-${orderId}`, JSON.stringify(newOrder));
        localStorage.setItem('latest-order', JSON.stringify(newOrder));
      } catch (err) {
        console.error('Failed to cache order', err);
      }

      // Trigger celebratory confetti
      confetti({
        particleCount: 140,
        spread: 80,
        origin: { y: 0.5 },
        colors: ['#3B241C', '#C69A55', '#70452F', '#A87952'],
      });

      if (onOrderSuccess) {
        onOrderSuccess(newOrder);
      }
      navigate(`/order-success/${orderId}`);
    }, 1200);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 rounded-full bg-[#FFF9F0] border-2 border-[#C69A55]/40 flex items-center justify-center text-4xl mb-4 shadow-sm">
          🧺
        </div>
        <h2 className="font-serif text-2xl font-bold text-[#3B241C]">
          Your Bakery Box is Empty
        </h2>
        <p className="text-xs sm:text-sm text-[#70452F] mt-2 max-w-md">
          Please select some of our wood-fired Nilgiri varkey or handmade cookies before proceeding to order.
        </p>
        <button
          onClick={handleBackToHome}
          className="mt-6 bg-[#3B241C] text-[#FFF9F0] px-6 py-3 rounded-xl font-bold text-xs shadow-warm transition-all"
        >
          Explore Bakery Specialties
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7EBD7] text-[#3B241C] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Header & Breadcrumb */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#A87952]/25">
          <button
            onClick={handleBackToHome}
            className="inline-flex items-center gap-2 bg-[#FFF9F0] hover:bg-[#3B241C] text-[#3B241C] hover:text-[#FFF9F0] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border border-[#A87952]/30 shadow-xs transition-all w-fit group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Bakery Menu</span>
          </button>

          {/* Stepper Indicator */}
          <div className="flex items-center gap-4 text-xs font-bold bg-[#FFF9F0] px-4 py-2 rounded-full border border-[#A87952]/30 shadow-xs w-fit">
            <button
              onClick={() => setStep('shipping')}
              className={`flex items-center gap-1.5 ${
                step === 'shipping' ? 'text-[#3B241C]' : 'text-emerald-700'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                  step === 'shipping' ? 'bg-[#3B241C] text-[#FFF9F0]' : 'bg-emerald-600 text-white'
                }`}
              >
                1
              </span>
              <span>1. Delivery Destination</span>
            </button>

            <span className="text-[#A87952]/50">➔</span>

            <button
              onClick={() => {
                if (validateShipping()) setStep('payment');
              }}
              className={`flex items-center gap-1.5 ${
                step === 'payment' ? 'text-[#3B241C]' : 'text-[#A87952]'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                  step === 'payment' ? 'bg-[#3B241C] text-[#FFF9F0]' : 'bg-[#A87952]/30 text-[#70452F]'
                }`}
              >
                2
              </span>
              <span>2. Payment Option</span>
            </button>
          </div>
        </div>

        {/* 2-Column Full Page Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Checkout Forms (7 Cols) */}
          <div className="lg:col-span-7 bg-[#FFF9F0] rounded-3xl p-6 sm:p-8 border border-[#C69A55]/40 shadow-warm">
            
            {step === 'shipping' ? (
              <form onSubmit={handleNextStep} id="checkout-shipping-form" className="space-y-5">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#A87952] block">
                    Step 1 of 2
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#3B241C] mt-0.5">
                    Where Should We Deliver Your Fresh Batch?
                  </h2>
                  <p className="text-xs text-[#70452F] mt-1">
                    Dispatched from our Charring Cross bakehouse in Ooty via Nilgiri Express Courier.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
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
                      className="w-full bg-[#F7EBD7] text-xs text-[#3B241C] p-3.5 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3B241C] mb-1">
                      Mobile Number * (For Delivery SMS)
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 9876543210"
                      value={shippingDetails.phone}
                      onChange={(e) => setShippingDetails({ ...shippingDetails, phone: e.target.value })}
                      className="w-full bg-[#F7EBD7] text-xs text-[#3B241C] p-3.5 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B241C] mb-1">
                    Email Address (For Tax Invoice & Courier Tracking)
                  </label>
                  <input
                    type="email"
                    placeholder="senthil@example.com"
                    value={shippingDetails.email}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, email: e.target.value })}
                    className="w-full bg-[#F7EBD7] text-xs text-[#3B241C] p-3.5 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B241C] mb-1">
                    House / Flat No., Street, Area Address *
                  </label>
                  <textarea
                    required
                    rows={2}
                    placeholder="e.g. Flat 3B, Nilgiri Greens, Near Botanical Garden Gate Road"
                    value={shippingDetails.address}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, address: e.target.value })}
                    className="w-full bg-[#F7EBD7] text-xs text-[#3B241C] p-3.5 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55] resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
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
                      className="w-full bg-[#F7EBD7] text-xs font-mono font-bold text-[#3B241C] p-3.5 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3B241C] mb-1">
                      City / Town *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.city}
                      onChange={(e) => setShippingDetails({ ...shippingDetails, city: e.target.value })}
                      className="w-full bg-[#F7EBD7] text-xs text-[#3B241C] p-3.5 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#3B241C] mb-1">
                      State *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.state}
                      onChange={(e) => setShippingDetails({ ...shippingDetails, state: e.target.value })}
                      className="w-full bg-[#F7EBD7] text-xs text-[#3B241C] p-3.5 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3B241C] mb-1">
                    Baker's Special Instruction / Landmark (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Please pack extra carefully for train journey / leave with security"
                    value={shippingDetails.deliveryNotes}
                    onChange={(e) => setShippingDetails({ ...shippingDetails, deliveryNotes: e.target.value })}
                    className="w-full bg-[#F7EBD7] text-xs text-[#3B241C] p-3.5 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                  />
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#A87952] block">
                    Step 2 of 2
                  </span>
                  <h2 className="font-serif text-2xl font-bold text-[#3B241C] mt-0.5">
                    Select Your Preferred Payment Mode
                  </h2>
                  <p className="text-xs text-[#70452F] mt-1">
                    Delivering to: <strong className="text-[#3B241C]">{shippingDetails.fullName}</strong> ({shippingDetails.city} - {shippingDetails.pincode})
                  </p>
                </div>

                {/* Payment Options Grid */}
                <div className="space-y-3 pt-2">
                  
                  {/* UPI */}
                  <label
                    onClick={() => setPaymentMethod('upi')}
                    className={`flex items-start gap-4 p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'upi'
                        ? 'bg-[#3B241C] text-[#FFF9F0] border-[#C69A55] shadow-md ring-1 ring-[#C69A55]'
                        : 'bg-[#F7EBD7] text-[#3B241C] border-[#A87952]/30 hover:border-[#C69A55]'
                    }`}
                  >
                    <div className="p-2.5 rounded-xl bg-[#FFF9F0] text-[#3B241C] shrink-0">
                      <QrCode className="w-6 h-6 text-[#C69A55]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm sm:text-base">UPI Instant Pay</span>
                        <span className="text-[10px] bg-emerald-600 text-white font-bold px-2 py-0.2 rounded-full">
                          Fastest
                        </span>
                      </div>
                      <p className={`text-xs mt-1 ${paymentMethod === 'upi' ? 'text-[#F7EBD7]/85' : 'text-[#70452F]'}`}>
                        Google Pay, PhonePe, Paytm, CRED or any UPI App
                      </p>
                    </div>
                  </label>

                  {/* Cards */}
                  <label
                    onClick={() => setPaymentMethod('card')}
                    className={`flex items-start gap-4 p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'bg-[#3B241C] text-[#FFF9F0] border-[#C69A55] shadow-md ring-1 ring-[#C69A55]'
                        : 'bg-[#F7EBD7] text-[#3B241C] border-[#A87952]/30 hover:border-[#C69A55]'
                    }`}
                  >
                    <div className="p-2.5 rounded-xl bg-[#FFF9F0] text-[#3B241C] shrink-0">
                      <CreditCard className="w-6 h-6 text-[#C69A55]" />
                    </div>
                    <div className="flex-1">
                      <span className="font-bold text-sm sm:text-base">Debit & Credit Card</span>
                      <p className={`text-xs mt-1 ${paymentMethod === 'card' ? 'text-[#F7EBD7]/85' : 'text-[#70452F]'}`}>
                        Visa, MasterCard, RuPay with 256-bit bank encryption
                      </p>
                    </div>
                  </label>

                  {/* Cash on Delivery */}
                  <label
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex items-start gap-4 p-4 sm:p-5 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'cod'
                        ? 'bg-[#3B241C] text-[#FFF9F0] border-[#C69A55] shadow-md ring-1 ring-[#C69A55]'
                        : 'bg-[#F7EBD7] text-[#3B241C] border-[#A87952]/30 hover:border-[#C69A55]'
                    }`}
                  >
                    <div className="p-2.5 rounded-xl bg-[#FFF9F0] text-[#3B241C] shrink-0">
                      <Banknote className="w-6 h-6 text-[#C69A55]" />
                    </div>
                    <div className="flex-1">
                      <span className="font-bold text-sm sm:text-base">Cash on Delivery (COD)</span>
                      <p className={`text-xs mt-1 ${paymentMethod === 'cod' ? 'text-[#F7EBD7]/85' : 'text-[#70452F]'}`}>
                        Pay cash or scan UPI at your doorstep upon arrival
                      </p>
                    </div>
                  </label>

                </div>

                {/* UPI QR Mock Box */}
                {paymentMethod === 'upi' && (
                  <div className="p-4 rounded-2xl bg-[#F7EBD7] border border-[#C69A55]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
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

                {/* Back to Address Link */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#70452F] hover:text-[#3B241C] transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                    <span>Change Delivery Address</span>
                  </button>
                </div>

              </div>
            )}

          </div>

          {/* Right Column: Sticky Order Summary (5 Cols) */}
          <div className="lg:col-span-5 bg-[#FFF9F0] rounded-3xl p-6 sm:p-8 border border-[#C69A55]/40 shadow-warm space-y-6">
            <div>
              <h3 className="font-serif text-lg font-bold text-[#3B241C]">
                Your Order Summary ({items.length} items)
              </h3>
              <p className="text-xs text-[#70452F] mt-0.5">
                Freshly packed in crush-proof Nilgiri tins.
              </p>
            </div>

            {/* Item list */}
            <div className="divide-y divide-[#A87952]/15 max-h-72 overflow-y-auto no-scrollbar space-y-3">
              {items.map((item) => (
                <div key={item.product.id} className="pt-3 first:pt-0 flex items-center gap-3">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-14 h-14 rounded-xl object-cover border border-[#A87952]/30 bg-[#F7EBD7] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif text-xs font-bold text-[#3B241C] truncate">
                      {item.product.name}
                    </h4>
                    <p className="text-[10px] text-[#A87952] font-semibold">{item.product.weight}</p>
                    <span className="text-[11px] text-[#70452F] font-bold">Qty: {item.quantity}</span>
                  </div>
                  <span className="text-xs font-black text-[#3B241C]">
                    ₹{item.product.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>

            {/* Coupon Code Input */}
            <div className="pt-3 border-t border-[#A87952]/20">
              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-emerald-50 border border-emerald-300 p-2.5 rounded-xl text-xs text-emerald-800">
                  <div className="flex items-center gap-1.5 font-bold">
                    <Tag className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Coupon "{appliedCoupon}" Active</span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs underline text-emerald-700 font-bold hover:text-emerald-900"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Coupon (e.g. OOTY15)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 bg-[#F7EBD7] text-xs text-[#3B241C] placeholder-[#A87952]/70 px-3 py-2.5 rounded-xl border border-[#A87952]/30 focus:outline-none focus:border-[#C69A55]"
                    />
                    <button
                      type="submit"
                      className="bg-[#70452F] hover:bg-[#3B241C] text-[#FFF9F0] text-xs font-bold px-4 py-2.5 rounded-xl transition-colors shrink-0"
                    >
                      Apply
                    </button>
                  </form>

                  {/* 1-Tap Popular Coupon Pills */}
                  <div className="flex items-center gap-1.5 text-[11px] text-[#70452F]">
                    <span className="text-[#A87952] font-semibold text-[10px]">Popular:</span>
                    <button
                      type="button"
                      onClick={() => applyCoupon('OOTY15')}
                      className="font-bold underline hover:text-[#3B241C] cursor-pointer text-[#3B241C]"
                    >
                      OOTY15 (15% Off)
                    </button>
                    <span>•</span>
                    <button
                      type="button"
                      onClick={() => applyCoupon('FREESHIP')}
                      className="font-bold underline hover:text-[#3B241C] cursor-pointer text-[#3B241C]"
                    >
                      FREESHIP
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Price Calculations Breakdown */}
            <div className="space-y-2 text-xs text-[#70452F] pt-3 border-t border-[#A87952]/20">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-[#3B241C]">₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Coupon Discount</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Nilgiri Express Shipping</span>
                <span className="font-semibold text-[#3B241C]">
                  {shipping === 0 ? (
                    <span className="text-emerald-700 font-bold uppercase text-[10px]">FREE EXPRESS</span>
                  ) : (
                    `₹${shipping}`
                  )}
                </span>
              </div>
              <div className="flex justify-between text-base font-black text-[#3B241C] pt-3 border-t border-[#A87952]/30">
                <span>Grand Total</span>
                <span className="font-serif text-xl">₹{total}</span>
              </div>
            </div>

            {/* Primary Action Button under Grand Total (E-commerce Best Practice) */}
            <div className="pt-2 space-y-2">
              {step === 'shipping' ? (
                <button
                  type="button"
                  onClick={() => {
                    if (validateShipping()) {
                      setStep('payment');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-[#3B241C] hover:bg-[#70452F] text-[#FFF9F0] py-4 px-6 rounded-2xl font-bold text-sm shadow-warm transition-all transform active:scale-98 group cursor-pointer"
                >
                  <span>Proceed to Payment Method</span>
                  <ArrowRight className="w-4 h-4 text-[#C69A55] group-hover:translate-x-1 transition-transform shrink-0" />
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={handlePlaceOrder}
                    className="w-full flex items-center justify-center gap-2 bg-[#C69A55] hover:bg-[#A87952] text-[#3B241C] hover:text-[#FFF9F0] py-4 px-6 rounded-2xl font-bold text-sm shadow-golden transition-all disabled:opacity-50 transform active:scale-98 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-[#3B241C] border-t-transparent rounded-full animate-spin" />
                        <span>Baking Fresh Wood Oven Batch...</span>
                      </span>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 shrink-0" />
                        <span>Confirm & Place Order (₹{total})</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="w-full text-center text-xs font-semibold text-[#70452F] hover:text-[#3B241C] py-1 flex items-center justify-center gap-1 transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Change Delivery Address</span>
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={handleBackToHome}
                className="w-full text-center text-xs font-semibold text-[#70452F] hover:text-[#3B241C] py-1.5 transition-colors"
              >
                Continue Browsing
              </button>
            </div>

            {/* Trust Assurances */}
            <div className="pt-3 border-t border-[#A87952]/20 space-y-2 text-[11px] text-[#A87952]">
              <div className="flex items-center gap-2 text-emerald-800 font-medium">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>100% Crispness & Damage-Free Guarantee</span>
              </div>
              <div className="flex items-center gap-2 text-[#70452F]">
                <Truck className="w-4 h-4 shrink-0 text-[#C69A55]" />
                <span>Direct express dispatch from Ooty bakery</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
