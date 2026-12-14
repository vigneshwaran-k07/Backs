import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Check, Star, Scale, ArrowUpRight } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  onOpenDetail?: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onOpenDetail }) => {
  const navigate = useNavigate();
  const { addToCart, items } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  // Check how many of this item are currently in the cart
  const cartItem = items.find((item) => item.product.id === product.id);
  const inCartQty = cartItem ? cartItem.quantity : 0;

  const handleCardClick = () => {
    if (onOpenDetail) {
      onOpenDetail(product.id);
    } else {
      navigate(`/product/${product.id}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div
      onClick={handleCardClick}
      className="group bg-[#FFF9F0] rounded-2xl overflow-hidden border border-[#A87952]/25 hover:border-[#C69A55] shadow-sm hover:shadow-warm-lg transition-all duration-300 flex flex-col justify-between cursor-pointer"
    >
      {/* Product Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F7EBD7]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1 items-start">
          {product.badge && (
            <span className="bg-[#3B241C] text-[#C69A55] border border-[#C69A55]/40 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
              {product.badge}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-emerald-700 text-[#FFF9F0] text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
              Save {discountPercent}%
            </span>
          )}
        </div>

        {/* Weight Tag */}
        <div className="absolute bottom-3 left-3 bg-[#FFF9F0]/90 backdrop-blur-md px-2 py-1 rounded-md text-[11px] font-semibold text-[#3B241C] flex items-center gap-1 border border-[#A87952]/30 shadow-xs">
          <Scale className="w-3 h-3 text-[#C69A55]" />
          <span>{product.weight}</span>
        </div>

        {/* Detail page indicator on Hover */}
        <div
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FFF9F0]/90 backdrop-blur-sm text-[#3B241C] group-hover:bg-[#3B241C] group-hover:text-[#FFF9F0] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-md transform hover:scale-110"
          title="View Product Page"
        >
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      {/* Product Content Info */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating & Baking Method */}
          <div className="flex items-center justify-between text-xs mb-1.5">
            <div className="flex items-center gap-1 text-amber-600 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>{product.rating}</span>
              <span className="text-[#A87952] font-normal">({product.reviewsCount})</span>
            </div>
            <span className="text-[10px] font-semibold text-[#A87952] bg-[#F7EBD7] px-2 py-0.5 rounded-full">
              {product.bakingStyle.split(' ')[0]} Baked
            </span>
          </div>

          {/* Product Title */}
          <h3 className="font-serif text-lg font-bold text-[#3B241C] group-hover:text-[#70452F] transition-colors line-clamp-1">
            {product.name}
          </h3>

          {/* Tamil Name */}
          {product.tamilName && (
            <p className="text-xs font-semibold text-[#A87952] mt-0.5">
              {product.tamilName}
            </p>
          )}

          {/* Short Tagline */}
          <p className="text-xs text-[#70452F] mt-2 line-clamp-2 leading-relaxed">
            {product.tagline}
          </p>
        </div>

        {/* Pricing and Action */}
        <div className="mt-5 pt-3 border-t border-[#A87952]/20 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-black text-[#3B241C]">
                ₹{product.price}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-[#A87952] line-through">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
            <span className="text-[10px] text-[#A87952] block font-medium">Incl. all taxes</span>
          </div>

          {/* Add to Box Button */}
          <button
            onClick={handleAddToCart}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs transition-all shadow-sm transform active:scale-95 ${
              justAdded
                ? 'bg-emerald-600 text-[#FFF9F0]'
                : inCartQty > 0
                ? 'bg-[#70452F] text-[#FFF9F0] hover:bg-[#3B241C]'
                : 'bg-[#3B241C] text-[#FFF9F0] hover:bg-[#70452F]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added!</span>
              </>
            ) : inCartQty > 0 ? (
              <>
                <span>In Box ({inCartQty})</span>
                <Plus className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 text-[#C69A55]" />
                <span>Add to Box</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
