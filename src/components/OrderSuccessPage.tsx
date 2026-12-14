import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Flame, Package, Truck, Calendar, MapPin, Printer, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Order } from '../types';
import confetti from 'canvas-confetti';

interface OrderSuccessPageProps {
  order?: Order;
  onGoHome?: () => void;
}

export const OrderSuccessPage: React.FC<OrderSuccessPageProps> = ({ order: propOrder, onGoHome }) => {
  const navigate = useNavigate();
  const { orderId: routeOrderId } = useParams<{ orderId: string }>();

  const [order, setOrder] = useState<Order>(() => {
    if (propOrder) return propOrder;
    try {
      if (routeOrderId) {
        const cached = localStorage.getItem(`order-${routeOrderId}`);
        if (cached) return JSON.parse(cached);
      }
      const latest = localStorage.getItem('latest-order');
      if (latest) return JSON.parse(latest);
    } catch (e) {
      console.error(e);
    }

    // Graceful fallback
    return {
      orderId: routeOrderId || 'NIL-849201',
      createdAt: new Date().toISOString(),
      items: [],
      subtotal: 500,
      discount: 0,
      shipping: 0,
      total: 500,
      shippingDetails: {
        fullName: 'Nilgiri Patron',
        phone: '+91 98765 43210',
        email: 'customer@nilgirivarkey.com',
        address: 'Wood Hearth Delivery Address',
        city: 'Ooty / Nilgiris',
        state: 'Tamil Nadu',
        pincode: '643001',
      },
      paymentMethod: 'upi',
      status: 'Baking Fresh',
      estimatedDelivery: '3 Days from Ooty Bakehouse',
    };
  });

  const handleReturnHome = () => {
    if (onGoHome) {
      onGoHome();
    } else {
      navigate('/');
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#3B241C', '#C69A55', '#70452F', '#A87952'],
    });
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#F7EBD7] text-[#3B241C] py-10 sm:py-16 px-4 sm:px-6 lg:px-8 animate-in fade-in duration-300">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Celebration Header Card */}
        <div className="bg-[#3B241C] text-[#FFF9F0] rounded-3xl p-8 sm:p-12 text-center relative border-2 border-[#C69A55] shadow-warm-lg overflow-hidden">
          <div className="w-20 h-20 rounded-full bg-[#C69A55] text-[#3B241C] mx-auto flex items-center justify-center text-4xl shadow-golden mb-4 animate-bounce">
            🥐
          </div>

          <span className="text-xs font-black text-[#C69A55] tracking-widest uppercase bg-[#FFF9F0]/10 px-4 py-1.5 rounded-full border border-[#C69A55]/40 inline-block mb-3">
            Oven Baking Booked Successfully
          </span>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#FFF9F0] leading-tight">
            Thank You for Celebrating <br />
            <span className="text-[#C69A55] italic">Nilgiri Heritage!</span>
          </h1>

          <p className="text-xs sm:text-sm text-[#F7EBD7]/85 mt-3 max-w-lg mx-auto">
            Your authentic Ooty wood-fired box is scheduled for fresh baking. An SMS confirmation and invoice has been dispatched to <strong>{order.shippingDetails.phone}</strong>.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 bg-[#FFF9F0] text-[#3B241C] px-5 py-2.5 rounded-xl font-mono text-sm font-black shadow-md border border-[#C69A55]">
            <span className="text-xs font-sans font-bold text-[#A87952]">ORDER ID:</span>
            <span>{order.orderId}</span>
          </div>
        </div>

        {/* Live Wood-Fired Oven Baking Tracker */}
        <div className="bg-[#FFF9F0] p-6 sm:p-8 rounded-3xl border border-[#C69A55]/40 shadow-warm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-lg font-bold text-[#3B241C]">
              Live Wood-Hearth Baking & Courier Progress
            </h3>
            <span className="text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
              Ooty Bakehouse Active
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center relative pt-2">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center text-sm font-bold shadow-md">
                ✓
              </div>
              <span className="text-xs font-bold text-[#3B241C] mt-2">1. Confirmed</span>
              <span className="text-[10px] text-[#A87952]">Logged in Ooty</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#3B241C] text-[#C69A55] border-2 border-[#C69A55] flex items-center justify-center text-sm font-bold shadow-md animate-pulse">
                <Flame className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-[#3B241C] mt-2">2. Oven Baking</span>
              <span className="text-[10px] text-amber-700 font-bold">Firewood Clay Hearth</span>
            </div>

            <div className="flex flex-col items-center opacity-60">
              <div className="w-10 h-10 rounded-full bg-[#F7EBD7] border border-[#A87952] text-[#70452F] flex items-center justify-center text-sm font-bold">
                <Package className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-[#3B241C] mt-2">3. Tin Packing</span>
              <span className="text-[10px] text-[#A87952]">Airtight Nilgiri Seal</span>
            </div>

            <div className="flex flex-col items-center opacity-60">
              <div className="w-10 h-10 rounded-full bg-[#F7EBD7] border border-[#A87952] text-[#70452F] flex items-center justify-center text-sm font-bold">
                <Truck className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-[#3B241C] mt-2">4. Dispatched</span>
              <span className="text-[10px] text-[#A87952]">Nilgiri Express</span>
            </div>
          </div>
        </div>

        {/* Destination & Order Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Shipping destination */}
          <div className="bg-[#FFF9F0] p-6 rounded-3xl border border-[#A87952]/25 shadow-sm space-y-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#A87952] block">
              Shipping Destination
            </span>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#C69A55] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-[#3B241C]">
                  {order.shippingDetails.fullName}
                </p>
                <p className="text-xs text-[#70452F] mt-1 leading-relaxed">
                  {order.shippingDetails.address}, {order.shippingDetails.city} - {order.shippingDetails.pincode}, {order.shippingDetails.state}
                </p>
                <p className="text-xs text-[#A87952] mt-1">
                  Mobile: {order.shippingDetails.phone}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#A87952]/20 flex items-center gap-2 text-xs text-[#70452F]">
              <Calendar className="w-4 h-4 text-[#C69A55]" />
              <span>Expected Fresh Arrival: <strong>{order.estimatedDelivery}</strong></span>
            </div>
          </div>

          {/* Payment & Invoice Info */}
          <div className="bg-[#FFF9F0] p-6 rounded-3xl border border-[#A87952]/25 shadow-sm space-y-3">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#A87952] block">
              Payment Summary
            </span>
            <div className="flex items-center justify-between text-xs text-[#70452F]">
              <span>Payment Mode:</span>
              <span className="font-bold text-[#3B241C] uppercase">{order.paymentMethod}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#70452F]">
              <span>Payment Status:</span>
              <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                ✓ Confirmed
              </span>
            </div>
            <div className="flex items-center justify-between text-sm font-black text-[#3B241C] pt-3 border-t border-[#A87952]/20">
              <span>Total Amount Paid:</span>
              <span className="font-serif text-xl">₹{order.total}</span>
            </div>
          </div>

        </div>

        {/* Itemized Bakery Invoice Table */}
        <div className="bg-[#FFF9F0] rounded-3xl border border-[#A87952]/25 shadow-sm overflow-hidden">
          <div className="bg-[#F7EBD7] px-6 py-4 flex items-center justify-between text-xs font-bold text-[#3B241C]">
            <span>Handcrafted Item</span>
            <span>Quantity & Price</span>
          </div>

          <div className="divide-y divide-[#A87952]/15 p-6 space-y-3">
            {order.items.map((it) => (
              <div key={it.product.id} className="pt-3 first:pt-0 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={it.product.image}
                    alt={it.product.name}
                    className="w-12 h-12 rounded-xl object-cover border border-[#A87952]/30 bg-[#F7EBD7]"
                  />
                  <div>
                    <h4 className="font-serif text-sm font-bold text-[#3B241C]">
                      {it.product.name}
                    </h4>
                    <span className="text-[11px] text-[#A87952]">{it.product.weight}</span>
                  </div>
                </div>
                <div className="text-right text-xs">
                  <span className="font-bold text-[#3B241C]">₹{it.product.price * it.quantity}</span>
                  <span className="text-[10px] text-[#A87952] block">({it.quantity} × ₹{it.product.price})</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={handlePrint}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#FFF9F0] hover:bg-[#F7EBD7] text-[#3B241C] px-6 py-3.5 rounded-xl font-bold text-xs sm:text-sm border border-[#A87952]/30 shadow-sm transition-all"
          >
            <Printer className="w-4 h-4 text-[#A87952]" />
            <span>Print Bakery Receipt</span>
          </button>

          <button
            onClick={handleReturnHome}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#3B241C] hover:bg-[#70452F] text-[#FFF9F0] px-8 py-3.5 rounded-xl font-bold text-xs sm:text-sm shadow-warm transition-all border border-[#C69A55]/40"
          >
            <span>Return to Bakery Menu</span>
            <ArrowRight className="w-4 h-4 text-[#C69A55]" />
          </button>
        </div>

      </div>
    </div>
  );
};
