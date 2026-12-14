import React, { useState } from 'react';
import { X, Star, Plus, Minus, ShoppingBag, Flame, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const ProductQuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart, setIsCheckoutOpen } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'ingredients' | 'storage'>('details');

  if (!quickViewProduct) return null;

  const product = quickViewProduct;

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    setQuickViewProduct(null);
    setIsCheckoutOpen(true);
  };

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="fixed inset-0"
        onClick={() => setQuickViewProduct(null)}
      />

      <div className="relative z-10 bg-[#FFF9F0] w-full max-w-3xl rounded-3xl overflow-hidden shadow-2xl border border-[#C69A55]/40 max-h-[90vh] flex flex-col md:flex-row animate-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#FFF9F0]/80 backdrop-blur-md text-[#3B241C] hover:bg-[#3B241C] hover:text-[#FFF9F0] flex items-center justify-center transition-colors shadow-md border border-[#A87952]/30"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Product Image & Highlights */}
        <div className="md:w-1/2 relative bg-[#F7EBD7] flex flex-col justify-between p-6">
          <div className="relative aspect-square rounded-2xl overflow-hidden shadow-inner border border-[#A87952]/20">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span className="absolute top-3 left-3 bg-[#3B241C] text-[#C69A55] border border-[#C69A55]/40 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                {product.badge}
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-[#70452F] bg-[#FFF9F0] p-3 rounded-xl border border-[#A87952]/20">
            <div className="flex items-center gap-1.5 font-bold">
              <Flame className="w-4 h-4 text-amber-600" />
              <span>{product.bakingStyle}</span>
            </div>
            <span className="font-semibold text-[#A87952]">{product.weight}</span>
          </div>
        </div>

        {/* Right Side: Product Details & Purchase Form */}
        <div className="md:w-1/2 p-6 md:p-8 overflow-y-auto flex flex-col justify-between">
          <div>
            {/* Rating and category */}
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center text-amber-600 font-bold text-xs bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 mr-1" />
                <span>{product.rating}</span>
                <span className="text-[#A87952] ml-1">({product.reviewsCount} reviews)</span>
              </div>
              <span className="text-xs text-[#A87952] uppercase font-bold tracking-wider">
                {product.category.replace('-', ' ')}
              </span>
            </div>

            {/* Title & Tamil Name */}
            <h2 className="font-serif text-2xl font-bold text-[#3B241C] leading-tight">
              {product.name}
            </h2>
            {product.tamilName && (
              <p className="text-sm font-semibold text-[#A87952] mt-1">
                {product.tamilName}
              </p>
            )}

            {/* Price section */}
            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-3xl font-black text-[#3B241C]">
                ₹{product.price}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-[#A87952] line-through">
                  ₹{product.originalPrice}
                </span>
              )}
              {discountPercent > 0 && (
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded-full border border-emerald-300">
                  Save {discountPercent}%
                </span>
              )}
            </div>

            {/* Tagline */}
            <p className="text-xs text-[#70452F] mt-2 italic font-medium">
              "{product.tagline}"
            </p>

            {/* Detail Tabs */}
            <div className="mt-5">
              <div className="flex gap-4 border-b border-[#A87952]/20 text-xs font-bold">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`pb-2 transition-colors relative ${
                    activeTab === 'details'
                      ? 'text-[#3B241C] border-b-2 border-[#C69A55]'
                      : 'text-[#A87952] hover:text-[#3B241C]'
                  }`}
                >
                  Description
                </button>
                <button
                  onClick={() => setActiveTab('ingredients')}
                  className={`pb-2 transition-colors relative ${
                    activeTab === 'ingredients'
                      ? 'text-[#3B241C] border-b-2 border-[#C69A55]'
                      : 'text-[#A87952] hover:text-[#3B241C]'
                  }`}
                >
                  Ingredients
                </button>
                <button
                  onClick={() => setActiveTab('storage')}
                  className={`pb-2 transition-colors relative ${
                    activeTab === 'storage'
                      ? 'text-[#3B241C] border-b-2 border-[#C69A55]'
                      : 'text-[#A87952] hover:text-[#3B241C]'
                  }`}
                >
                  Storage & Life
                </button>
              </div>

              <div className="py-3 text-xs text-[#70452F] leading-relaxed min-h-[70px]">
                {activeTab === 'details' && (
                  <p>{product.description}</p>
                )}
                {activeTab === 'ingredients' && (
                  <div className="flex flex-wrap gap-1.5">
                    {product.ingredients.map((ing, i) => (
                      <span
                        key={i}
                        className="bg-[#F7EBD7] text-[#3B241C] px-2.5 py-1 rounded-md text-[11px] font-semibold border border-[#A87952]/20"
                      >
                        ✓ {ing}
                      </span>
                    ))}
                  </div>
                )}
                {activeTab === 'storage' && (
                  <div className="space-y-1.5">
                    <p><span className="font-bold text-[#3B241C]">Shelf Life:</span> {product.shelfLife}</p>
                    <p className="text-[11px] text-[#A87952]">Keep in an airtight tin away from direct sunlight. To experience maximum crispiness, warm for 2 minutes in a dry pan before serving with tea.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quantity & CTA Section */}
          <div className="pt-4 border-t border-[#A87952]/20 mt-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#3B241C]">Select Quantity:</span>
              <div className="flex items-center gap-3 bg-[#F7EBD7] px-3 py-1.5 rounded-xl border border-[#A87952]/30">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-6 h-6 rounded-md bg-[#FFF9F0] text-[#3B241C] flex items-center justify-center font-bold hover:bg-[#C69A55] transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="text-sm font-bold text-[#3B241C] w-6 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-6 h-6 rounded-md bg-[#FFF9F0] text-[#3B241C] flex items-center justify-center font-bold hover:bg-[#C69A55] transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                onClick={handleAddToCart}
                className="flex items-center justify-center gap-2 bg-[#3B241C] hover:bg-[#70452F] text-[#FFF9F0] py-3 px-4 rounded-xl font-bold text-xs shadow-warm transition-all"
              >
                <ShoppingBag className="w-4 h-4 text-[#C69A55]" />
                <span>Add to Box</span>
              </button>
              <button
                onClick={handleBuyNow}
                className="flex items-center justify-center gap-1.5 bg-[#C69A55] hover:bg-[#A87952] text-[#3B241C] hover:text-[#FFF9F0] py-3 px-4 rounded-xl font-bold text-xs shadow-golden transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Order Now</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
