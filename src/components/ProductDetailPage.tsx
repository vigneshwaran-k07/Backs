import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Plus, Minus, ShoppingBag, Sparkles, Flame, ShieldCheck, Truck, Scale, Check } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';

interface ProductDetailPageProps {
  productId?: string;
  onBack?: () => void;
  onSelectProduct?: (id: string) => void;
  onProceedToCheckout?: () => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  onBack,
  onSelectProduct,
  onProceedToCheckout,
}) => {
  const navigate = useNavigate();
  const { productId: routeProductId } = useParams<{ productId: string }>();
  const activeProductId = productId || routeProductId;

  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'craft' | 'ingredients' | 'storage'>('craft');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeProductId]);

  const product = PRODUCTS.find((p) => p.id === activeProductId) || PRODUCTS[0];

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate('/');
    }
  };

  const handleSelectRelated = (id: string) => {
    if (onSelectProduct) {
      onSelectProduct(id);
    } else {
      navigate(`/product/${id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  const handleOrderNow = () => {
    addToCart(product, quantity);
    if (onProceedToCheckout) {
      onProceedToCheckout();
    } else {
      navigate('/checkout');
    }
  };

  return (
    <div className="min-h-screen bg-[#F7EBD7] text-[#3B241C] py-4 sm:py-8 px-3 sm:px-6 lg:px-8 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-4 sm:mb-6 flex items-center justify-between">
          <button
            onClick={handleBack}
            className="inline-flex items-center gap-2 bg-[#FFF9F0] hover:bg-[#3B241C] text-[#3B241C] hover:text-[#FFF9F0] px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border border-[#A87952]/30 shadow-xs transition-all group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Bakery Menu</span>
          </button>

          <span className="text-[11px] sm:text-xs text-[#A87952] font-semibold hidden md:inline">
            Home / {product.category.replace('-', ' ')} / <strong className="text-[#3B241C]">{product.name}</strong>
          </span>
        </div>

        {/* Product Main Detail Card */}
        <div className="bg-[#FFF9F0] rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 border border-[#C69A55]/40 shadow-warm-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-start">
            
            {/* Left Column: Product Photography & Badges */}
            <div className="lg:col-span-6 space-y-3 sm:space-y-4">
              <div className="relative aspect-[4/3] sm:aspect-[4/3.5] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#F7EBD7] border border-[#C69A55]/30 shadow-inner group">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Badges on image */}
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 flex flex-col gap-1.5 sm:gap-2">
                  {product.badge && (
                    <span className="bg-[#3B241C] text-[#C69A55] border border-[#C69A55]/50 text-[10px] sm:text-xs font-black uppercase tracking-wider px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full shadow-md">
                      {product.badge}
                    </span>
                  )}
                  {discountPercent > 0 && (
                    <span className="bg-emerald-700 text-[#FFF9F0] text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full shadow-md w-fit">
                      Save {discountPercent}%
                    </span>
                  )}
                </div>

                {/* Baking style badge */}
                <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 bg-[#FFF9F0]/95 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-xl text-[10px] sm:text-xs font-bold text-[#3B241C] flex items-center gap-1.5 border border-[#A87952]/30 shadow-md">
                  <Flame className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                  <span>{product.bakingStyle}</span>
                </div>
              </div>

              {/* Trust Features Strip under Image */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1">
                <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-[#F7EBD7]/60 border border-[#A87952]/20 text-center">
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C69A55] mx-auto mb-0.5 sm:mb-1" />
                  <p className="text-[10px] sm:text-[11px] font-bold text-[#3B241C]">72 Layers</p>
                  <p className="text-[9px] sm:text-[10px] text-[#A87952]">Never soggy in tea</p>
                </div>
                <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-[#F7EBD7]/60 border border-[#A87952]/20 text-center">
                  <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700 mx-auto mb-0.5 sm:mb-1" />
                  <p className="text-[10px] sm:text-[11px] font-bold text-[#3B241C]">Pure Butter</p>
                  <p className="text-[9px] sm:text-[10px] text-[#A87952]">0% Palm oil</p>
                </div>
                <div className="p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-[#F7EBD7]/60 border border-[#A87952]/20 text-center">
                  <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A87952] mx-auto mb-0.5 sm:mb-1" />
                  <p className="text-[10px] sm:text-[11px] font-bold text-[#3B241C]">Airtight Tin</p>
                  <p className="text-[9px] sm:text-[10px] text-[#A87952]">Crush-proof</p>
                </div>
              </div>
            </div>

            {/* Right Column: Pricing, Specs & Actions */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-4 sm:space-y-6">
              <div>
                
                {/* Category & Rating */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] sm:text-xs uppercase font-extrabold tracking-widest text-[#A87952] bg-[#F7EBD7] px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border border-[#A87952]/30">
                    {product.category.replace('-', ' ')}
                  </span>

                  <div className="flex items-center gap-1 bg-amber-50 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full border border-amber-200">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span className="text-xs font-bold text-amber-900">{product.rating}</span>
                    <span className="text-[10px] sm:text-[11px] text-[#A87952]">({product.reviewsCount})</span>
                  </div>
                </div>

                {/* Main Titles */}
                <h1 className="font-serif text-2xl sm:text-4xl font-black text-[#3B241C] leading-tight">
                  {product.name}
                </h1>
                {product.tamilName && (
                  <p className="text-sm sm:text-base font-bold text-[#A87952] mt-0.5 sm:mt-1">
                    {product.tamilName}
                  </p>
                )}

                {/* Tagline */}
                <p className="text-xs sm:text-sm text-[#70452F] mt-2 sm:mt-3 font-medium leading-relaxed italic border-l-2 border-[#C69A55] pl-2.5 sm:pl-3 py-0.5">
                  "{product.tagline}"
                </p>

                {/* Price Display */}
                <div className="mt-4 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-[#F7EBD7]/50 border border-[#A87952]/20 flex items-center justify-between">
                  <div className="flex items-baseline gap-2 sm:gap-3">
                    <span className="font-serif text-2xl sm:text-4xl font-black text-[#3B241C]">
                      ₹{product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs sm:text-base text-[#A87952] line-through font-semibold">
                        ₹{product.originalPrice}
                      </span>
                    )}
                    <span className="text-[9px] sm:text-[11px] text-emerald-800 font-bold bg-emerald-100 px-1.5 sm:px-2 py-0.5 rounded">
                      Tax Incl.
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-[#3B241C] flex items-center gap-1 justify-end">
                      <Scale className="w-3 h-3 text-[#C69A55]" />
                      {product.weight}
                    </span>
                    <span className="text-[10px] text-emerald-700 font-bold">In Stock</span>
                  </div>
                </div>

                {/* Quantity and Actions */}
                <div className="mt-5 space-y-3 sm:space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#3B241C]">Select Quantity:</span>
                    <div className="flex items-center gap-2.5 bg-[#F7EBD7] px-3 py-1.5 rounded-xl sm:rounded-2xl border border-[#A87952]/30">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-6 h-6 rounded bg-[#FFF9F0] text-[#3B241C] flex items-center justify-center font-bold hover:bg-[#C69A55] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm sm:text-base font-black text-[#3B241C] w-5 text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-6 h-6 rounded bg-[#FFF9F0] text-[#3B241C] flex items-center justify-center font-bold hover:bg-[#C69A55] transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Primary Action Buttons (Full width on mobile) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3.5 pt-1">
                    <button
                      onClick={handleAddToCart}
                      className={`flex items-center justify-center gap-2 py-3.5 sm:py-4 px-4 sm:px-6 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm shadow-warm transition-all transform active:scale-98 ${
                        justAdded
                          ? 'bg-emerald-700 text-[#FFF9F0]'
                          : 'bg-[#3B241C] hover:bg-[#70452F] text-[#FFF9F0]'
                      }`}
                    >
                      {justAdded ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-300" />
                          <span>Added to Your Box!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4 text-[#C69A55]" />
                          <span>Add to Box (₹{product.price * quantity})</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={handleOrderNow}
                      className="flex items-center justify-center gap-2 bg-[#C69A55] hover:bg-[#A87952] text-[#3B241C] hover:text-[#FFF9F0] py-3.5 sm:py-4 px-4 sm:px-6 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-sm shadow-golden transition-all transform active:scale-98 border border-[#3B241C]/20"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Order Now (Fast Checkout)</span>
                    </button>
                  </div>
                </div>

                {/* Delivery reassurance */}
                <div className="mt-3.5 flex items-center gap-2 text-[11px] sm:text-xs text-[#70452F] bg-[#F7EBD7]/40 p-2.5 sm:p-3 rounded-xl border border-[#A87952]/20">
                  <Truck className="w-4 h-4 text-[#C69A55] shrink-0" />
                  <span>
                    Ships fresh within 24 hours from Ooty • Free Delivery over ₹599
                  </span>
                </div>

              </div>

              {/* Deep Info Tabs with Touch Scrolling */}
              <div className="pt-4 sm:pt-6 border-t border-[#A87952]/25">
                <div className="flex gap-3 sm:gap-4 border-b border-[#A87952]/20 text-xs font-bold overflow-x-auto no-scrollbar pb-0.5">
                  <button
                    onClick={() => setActiveTab('craft')}
                    className={`pb-2 transition-colors whitespace-nowrap relative ${
                      activeTab === 'craft'
                        ? 'text-[#3B241C] border-b-2 border-[#C69A55]'
                        : 'text-[#A87952] hover:text-[#3B241C]'
                    }`}
                  >
                    Baking Craft
                  </button>
                  <button
                    onClick={() => setActiveTab('ingredients')}
                    className={`pb-2 transition-colors whitespace-nowrap relative ${
                      activeTab === 'ingredients'
                        ? 'text-[#3B241C] border-b-2 border-[#C69A55]'
                        : 'text-[#A87952] hover:text-[#3B241C]'
                    }`}
                  >
                    Pure Ingredients
                  </button>
                  <button
                    onClick={() => setActiveTab('storage')}
                    className={`pb-2 transition-colors whitespace-nowrap relative ${
                      activeTab === 'storage'
                        ? 'text-[#3B241C] border-b-2 border-[#C69A55]'
                        : 'text-[#A87952] hover:text-[#3B241C]'
                    }`}
                  >
                    Storage & Serving
                  </button>
                </div>

                <div className="py-3 text-xs sm:text-sm text-[#70452F] leading-relaxed min-h-[80px]">
                  {activeTab === 'craft' && (
                    <div className="space-y-1.5">
                      <p>{product.description}</p>
                      <p className="text-[11px] text-[#A87952]">
                        Slowly fermented for 18 hours in Doddabetta's natural cold air and baked over Nilgiri firewood hearths.
                      </p>
                    </div>
                  )}

                  {activeTab === 'ingredients' && (
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {product.ingredients.map((ing, i) => (
                          <span
                            key={i}
                            className="bg-[#F7EBD7] text-[#3B241C] px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold border border-[#A87952]/30"
                          >
                            ✓ {ing}
                          </span>
                        ))}
                      </div>
                      <p className="text-[10px] sm:text-[11px] text-[#A87952]">
                        100% Vegetarian • Zero preservatives • Zero palm oil.
                      </p>
                    </div>
                  )}

                  {activeTab === 'storage' && (
                    <div className="space-y-1.5">
                      <p>
                        <strong className="text-[#3B241C]">Guaranteed Freshness:</strong> {product.shelfLife}
                      </p>
                      <p className="text-[11px]">
                        Keep sealed in our airtight tin. Warm for 2 minutes on dry pan before tea.
                      </p>
                    </div>
                  )}
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Related Specialties */}
        <div className="mt-12 sm:mt-16">
          <div className="flex items-center justify-between mb-6 sm:mb-8">
            <div>
              <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-[#A87952]">
                Complete Your Nilgiri Box
              </span>
              <h2 className="font-serif text-xl sm:text-3xl font-bold text-[#3B241C] mt-0.5">
                You Might Also Relish
              </h2>
            </div>
            <button
              onClick={handleBack}
              className="text-xs font-bold text-[#3B241C] underline hover:text-[#C69A55]"
            >
              Full Menu →
            </button>
          </div>

          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {relatedProducts.map((rel) => (
              <div
                key={rel.id}
                onClick={() => handleSelectRelated(rel.id)}
                className="group bg-[#FFF9F0] rounded-2xl overflow-hidden border border-[#A87952]/25 hover:border-[#C69A55] shadow-xs hover:shadow-warm transition-all p-3 sm:p-4 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#F7EBD7] mb-2.5 sm:mb-3">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <span className="text-[9px] sm:text-[10px] uppercase font-bold text-[#A87952] block">
                    {rel.category.replace('-', ' ')}
                  </span>
                  <h3 className="font-serif text-xs sm:text-sm font-bold text-[#3B241C] group-hover:text-[#70452F] line-clamp-1">
                    {rel.name}
                  </h3>
                </div>

                <div className="mt-2.5 pt-2.5 border-t border-[#A87952]/20 flex items-center justify-between">
                  <span className="font-black text-xs sm:text-sm text-[#3B241C]">₹{rel.price}</span>
                  <span className="text-[11px] sm:text-xs font-bold text-[#C69A55] group-hover:underline">
                    View Details →
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
