import React from 'react';
import { Flame, Package, Truck, Calendar, MapPin, Printer, ArrowRight, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const OrderConfirmationModal: React.FC = () => {
  const { lastCompletedOrder, setLastCompletedOrder } = useCart();

  if (!lastCompletedOrder) return null;

  const order = lastCompletedOrder;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-300">
      <div 
        className="fixed inset-0"
        onClick={() => setLastCompletedOrder(null)}
      />

      <div className="relative z-10 bg-[#FFF9F0] w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border-2 border-[#C69A55] flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-[#3B241C] text-[#FFF9F0] p-6 text-center relative border-b border-[#C69A55]/30">
          <button
            onClick={() => setLastCompletedOrder(null)}
            className="absolute top-4 right-4 p-2 text-[#F7EBD7] hover:text-white rounded-full transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-16 h-16 rounded-full bg-[#C69A55] text-[#3B241C] mx-auto flex items-center justify-center text-3xl shadow-golden mb-3 animate-bounce">
            🥐
          </div>
          <span className="text-xs font-bold text-[#C69A55] tracking-widest uppercase">
            Order Confirmed & Baking Scheduled
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1 text-[#FFF9F0]">
            Thank You for Celebrating Nilgiri Heritage!
          </h2>
          <p className="text-xs text-[#F7EBD7]/80 mt-1">
            Order Reference: <span className="font-mono font-bold text-[#C69A55]">{order.orderId}</span>
          </p>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Tracking Step Timeline */}
          <div className="bg-[#F7EBD7] p-5 rounded-2xl border border-[#A87952]/20">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#70452F] mb-4">
              Live Wood-Oven Baking Status
            </h4>
            
            <div className="grid grid-cols-4 gap-2 text-center relative">
              {/* Connector line */}
              <div className="absolute top-4 left-6 right-6 h-0.5 bg-[#A87952]/30 -z-0" />

              <div className="flex flex-col items-center relative z-10">
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shadow-sm">
                  ✓
                </div>
                <span className="text-[11px] font-bold text-[#3B241C] mt-2">Confirmed</span>
                <span className="text-[9px] text-[#70452F]">Logged in Ooty</span>
              </div>

              <div className="flex flex-col items-center relative z-10">
                <div className="w-8 h-8 rounded-full bg-[#3B241C] text-[#C69A55] border-2 border-[#C69A55] flex items-center justify-center text-xs font-bold shadow-sm animate-pulse">
                  <Flame className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold text-[#3B241C] mt-2">Baking</span>
                <span className="text-[9px] text-amber-700 font-semibold">Firewood Oven</span>
              </div>

              <div className="flex flex-col items-center relative z-10 opacity-60">
                <div className="w-8 h-8 rounded-full bg-[#FFF9F0] border border-[#A87952] text-[#70452F] flex items-center justify-center text-xs font-bold shadow-sm">
                  <Package className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold text-[#3B241C] mt-2">Tin Packing</span>
                <span className="text-[9px] text-[#70452F]">Airtight Seal</span>
              </div>

              <div className="flex flex-col items-center relative z-10 opacity-60">
                <div className="w-8 h-8 rounded-full bg-[#FFF9F0] border border-[#A87952] text-[#70452F] flex items-center justify-center text-xs font-bold shadow-sm">
                  <Truck className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold text-[#3B241C] mt-2">Dispatched</span>
                <span className="text-[9px] text-[#70452F]">Nilgiri Express</span>
              </div>
            </div>
          </div>

          {/* Delivery & Destination info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#F7EBD7]/60 border border-[#A87952]/20 flex items-start gap-3">
              <Calendar className="w-5 h-5 text-[#C69A55] shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A87952]">
                  Estimated Fresh Arrival
                </span>
                <p className="text-sm font-bold text-[#3B241C] mt-0.5">
                  {order.estimatedDelivery}
                </p>
                <p className="text-[11px] text-[#70452F]">Direct hill courier tracking sent to {order.shippingDetails.phone}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#F7EBD7]/60 border border-[#A87952]/20 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#C69A55] shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#A87952]">
                  Delivering To
                </span>
                <p className="text-xs font-bold text-[#3B241C] mt-0.5">
                  {order.shippingDetails.fullName}
                </p>
                <p className="text-[11px] text-[#70452F] line-clamp-2">
                  {order.shippingDetails.address}, {order.shippingDetails.city} - {order.shippingDetails.pincode}
                </p>
              </div>
            </div>
          </div>

          {/* Ordered Items Summary */}
          <div className="border border-[#A87952]/20 rounded-2xl overflow-hidden">
            <div className="bg-[#F7EBD7] px-4 py-2.5 text-xs font-bold text-[#3B241C] flex justify-between">
              <span>Items in this Batch</span>
              <span>Subtotal</span>
            </div>
            <div className="p-4 divide-y divide-[#A87952]/15 space-y-2 text-xs">
              {order.items.map((it) => (
                <div key={it.product.id} className="pt-2 flex justify-between items-center text-[#3B241C]">
                  <div>
                    <span className="font-semibold">{it.product.name}</span>
                    <span className="text-[10px] text-[#A87952] block">{it.quantity} × {it.product.weight}</span>
                  </div>
                  <span className="font-bold">₹{it.product.price * it.quantity}</span>
                </div>
              ))}
              
              <div className="pt-3 flex justify-between text-[#70452F]">
                <span>Shipping ({order.shipping === 0 ? 'Free Express' : 'Standard'})</span>
                <span>{order.shipping === 0 ? '₹0' : `₹${order.shipping}`}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-700 font-semibold">
                  <span>Special Discount</span>
                  <span>-₹{order.discount}</span>
                </div>
              )}
              <div className="pt-2 flex justify-between text-base font-black text-[#3B241C]">
                <span>Total Paid ({order.paymentMethod.toUpperCase()})</span>
                <span className="font-serif text-lg">₹{order.total}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-5 bg-[#F7EBD7] border-t border-[#A87952]/20 flex items-center justify-between gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-[#FFF9F0] hover:bg-[#F7EBD7] text-[#3B241C] px-4 py-2.5 rounded-xl font-bold text-xs border border-[#A87952]/30 transition-colors shadow-sm"
          >
            <Printer className="w-4 h-4 text-[#A87952]" />
            <span>Print Receipt</span>
          </button>

          <button
            onClick={() => setLastCompletedOrder(null)}
            className="flex items-center gap-2 bg-[#3B241C] hover:bg-[#70452F] text-[#FFF9F0] px-6 py-2.5 rounded-xl font-bold text-xs shadow-warm transition-all border border-[#C69A55]/40"
          >
            <span>Back to Store</span>
            <ArrowRight className="w-4 h-4 text-[#C69A55]" />
          </button>
        </div>

      </div>
    </div>
  );
};
