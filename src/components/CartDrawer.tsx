import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ArrowRight, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartDrawerProps {
  onProceedToCheckout?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onProceedToCheckout }) => {
  const navigate = useNavigate();
  const {
    isCartOpen,
    setIsCartOpen,
    items,
    removeFromCart,
    updateQuantity,
    subtotal,
    discount,
    shipping,
    total,
    freeShippingThreshold,
    amountNeededForFreeShipping,
  } = useCart();

  const handleCheckout = () => {
    setIsCartOpen(false);
    if (onProceedToCheckout) {
      onProceedToCheckout();
    } else {
      navigate('/checkout');
    }
  };

  if (!isCartOpen) return null;

  const progressPercent = Math.min(
    100,
    Math.round((subtotal / freeShippingThreshold) * 100)
  );

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer Container (Full width on mobile, 440px on tablet/desktop) */}
      <div className="fixed inset-y-0 right-0 max-w-full flex w-full sm:w-auto pl-0 sm:pl-10">
        <div className="w-full sm:w-screen sm:max-w-md bg-[#FFF9F0] sm:border-l border-[#C69A55]/30 shadow-2xl flex flex-col justify-between overflow-x-hidden animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="p-3.5 sm:p-4 border-b border-[#A87952]/20 flex items-center justify-between bg-[#F7EBD7] shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#3B241C] text-[#C69A55] flex items-center justify-center font-bold text-sm shadow-sm">
                🥐
              </div>
              <div>
                <h2 className="font-serif text-base sm:text-lg font-bold text-[#3B241C] leading-tight">
                  Your Nilgiri Bakery Box
                </h2>
                <p className="text-[11px] text-[#70452F]">
                  {items.length === 0 ? 'Your box is empty' : `${items.length} handcrafted items`}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 text-[#70452F] hover:text-[#3B241C] hover:bg-[#FFF9F0] rounded-full transition-colors"
              aria-label="Close Cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Progress Meter - Compact */}
          <div className="bg-[#FFF9F0] px-4 py-2 sm:py-2.5 border-b border-[#A87952]/15 shrink-0">
            <div className="flex items-center justify-between text-xs mb-1 font-semibold">
              <span className="flex items-center gap-1.5 text-[#3B241C]">
                <Truck className="w-3.5 h-3.5 text-[#C69A55] shrink-0" />
                {amountNeededForFreeShipping === 0 ? (
                  <span className="text-emerald-700 font-bold text-[11px] sm:text-xs">
                    🎉 Free Express Delivery Unlocked!
                  </span>
                ) : (
                  <span className="text-[11px] sm:text-xs">
                    Add <strong className="text-[#3B241C]">₹{amountNeededForFreeShipping}</strong> more for Free Delivery
                  </span>
                )}
              </span>
              <span className="text-[10px] text-[#A87952] font-bold">{progressPercent}%</span>
            </div>

            <div className="w-full bg-[#F7EBD7] rounded-full h-1.5 overflow-hidden border border-[#A87952]/20">
              <div
                className="bg-gradient-to-r from-[#A87952] to-[#C69A55] h-full rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Cart Item List - Expansive, Touch-Friendly, Easy Scrolling */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-4 space-y-2.5 touch-pan-y overscroll-contain">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#F7EBD7] flex items-center justify-center text-3xl sm:text-4xl shadow-inner border border-[#A87952]/20">
                  🧺
                </div>
                <div>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-[#3B241C]">
                    Your Bakery Box is Empty
                  </h3>
                  <p className="text-xs text-[#70452F] mt-1 max-w-xs leading-relaxed">
                    Treat yourself to our warm, flaky Ooty varkey, traditional butter cookies, or rich heritage plum cakes!
                  </p>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="bg-[#3B241C] text-[#FFF9F0] hover:bg-[#70452F] px-5 py-2.5 rounded-xl font-bold text-xs shadow-warm transition-all"
                >
                  Explore Specialties
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.product.id}
                  className="p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-[#F7EBD7]/50 border border-[#A87952]/25 shadow-xs flex items-center gap-3"
                >
                  {/* Compact thumbnail */}
                  <div className="w-16 h-16 min-w-[4rem] max-w-[4rem] rounded-xl overflow-hidden bg-[#F7EBD7] border border-[#A87952]/30 shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Item details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                    <div>
                      <div className="flex items-start justify-between gap-1.5">
                        <h4 className="font-serif text-xs sm:text-sm font-bold text-[#3B241C] truncate leading-tight">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-[#A87952] hover:text-rose-600 transition-colors p-1 shrink-0"
                          title="Remove item"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-[10px] text-[#A87952] font-semibold">{item.product.weight}</p>
                    </div>

                    <div className="flex items-center justify-between gap-2 mt-1.5">
                      {/* Quantity stepper */}
                      <div className="flex items-center gap-1.5 bg-[#FFF9F0] px-2 py-0.5 rounded-lg border border-[#A87952]/30">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="w-5 h-5 rounded text-[#3B241C] flex items-center justify-center hover:bg-[#C69A55] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-2.5 h-2.5" />
                        </button>
                        <span className="text-xs font-bold text-[#3B241C] w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="w-5 h-5 rounded text-[#3B241C] flex items-center justify-center hover:bg-[#C69A55] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-2.5 h-2.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-xs sm:text-sm font-black text-[#3B241C]">
                          ₹{item.product.price * item.quantity}
                        </span>
                        {item.quantity > 1 && (
                          <span className="text-[9px] text-[#A87952] block leading-none">
                            (₹{item.product.price} ea)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Area - Compact & Direct */}
          {items.length > 0 && (
            <div className="p-3.5 sm:p-4 bg-[#F7EBD7] border-t border-[#A87952]/25 space-y-3 shrink-0">
              
              {/* Price Calculations */}
              <div className="space-y-1 text-xs text-[#70452F]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#3B241C]">₹{subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Discount</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Nilgiri Express Delivery</span>
                  <span className="font-semibold text-[#3B241C]">
                    {shipping === 0 ? (
                      <span className="text-emerald-700 font-bold uppercase text-[10px]">FREE</span>
                    ) : (
                      `₹${shipping}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-sm sm:text-base font-black text-[#3B241C] pt-1.5 border-t border-[#A87952]/25">
                  <span>Grand Total</span>
                  <span className="font-serif text-base sm:text-lg">₹{total}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full flex items-center justify-center gap-2 bg-[#3B241C] hover:bg-[#70452F] text-[#FFF9F0] py-3 sm:py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm shadow-warm transition-all transform active:scale-98 border border-[#C69A55]/40 group"
              >
                <span>Proceed to Order (₹{total})</span>
                <ArrowRight className="w-4 h-4 text-[#C69A55] group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] sm:text-[11px] text-[#A87952]">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>100% Crispness Guarantee on Delivery</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
