import React from 'react';
import { ArrowRight, Flame, Clock, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

interface HeroProps {
  onExploreClick: () => void;
  onStoryClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onStoryClick }) => {
  const { addToCart } = useCart();
  const signatureVarkey = PRODUCTS[0];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF9F0] via-[#F7EBD7] to-[#F7EBD7] pt-6 pb-12 sm:pt-12 sm:pb-20 border-b border-[#A87952]/20">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-[#C69A55]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Heritage Pill */}
            <div className="inline-flex items-center gap-2 bg-[#FFF9F0] border border-[#C69A55]/40 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full shadow-sm mb-4 sm:mb-6">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#70452F]">
                Hand-Rolled in Ooty Since 1928
              </span>
              <span className="text-[#C69A55] text-xs">★</span>
              <span className="text-xs font-medium text-[#A87952] hidden sm:inline">Firewood Clay Ovens</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#3B241C] leading-[1.18] sm:leading-[1.15]">
              Every Crunch Tells a <br />
              <span className="text-[#70452F] italic font-normal">95-Year Nilgiri</span>{' '}
              <span className="relative inline-block text-[#3B241C]">
                Heritage Story.
                <span className="absolute bottom-1 sm:bottom-1.5 left-0 w-full h-2.5 sm:h-3 bg-[#C69A55]/30 -z-10 transform -rotate-1 rounded-sm" />
              </span>
            </h1>

            {/* Tamil Subtext & description */}
            <p className="mt-3 sm:mt-4 text-sm sm:text-lg font-medium text-[#70452F]/90 leading-snug">
              ஊட்டியின் பிரசித்தி பெற்ற மொறுமொறுப்பான பாரம்பரிய வர்க்கி & பிளம் கேக்குகள்.
            </p>
            <p className="mt-2 text-xs sm:text-base text-[#70452F] leading-relaxed max-w-xl">
              Handcrafted in the misty Nilgiri hills using slow-fermented wheat dough, pure mountain dairy butter, and fired in century-old wood ovens. Delivered fresh from Ooty directly to your doorstep.
            </p>

            {/* CTAs */}
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#3B241C] hover:bg-[#70452F] text-[#FFF9F0] px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl font-bold text-xs sm:text-base shadow-warm hover:shadow-warm-lg transition-all transform active:scale-98 border border-[#C69A55]/50 group"
              >
                <span>Explore Varkey & Bakery Treats</span>
                <ArrowRight className="w-4 h-4 text-[#C69A55] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onStoryClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#FFF9F0] hover:bg-[#F7EBD7] text-[#3B241C] px-5 sm:px-6 py-3.5 sm:py-4 rounded-xl font-bold text-xs sm:text-base border border-[#A87952]/40 transition-colors shadow-sm"
              >
                <span>Our 1928 Legacy</span>
              </button>
            </div>

            {/* Key Pillars */}
            <div className="mt-8 pt-6 sm:mt-10 sm:pt-8 border-t border-[#A87952]/30 w-full grid grid-cols-3 gap-2 sm:gap-4 text-center sm:text-left">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#3B241C]">72</p>
                <p className="text-[10px] sm:text-xs font-semibold text-[#70452F] uppercase tracking-wider mt-0.5">Flaky Layers</p>
                <p className="text-[10px] sm:text-[11px] text-[#A87952] hidden sm:block">Perfection in every bite</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#3B241C]">100%</p>
                <p className="text-[10px] sm:text-xs font-semibold text-[#70452F] uppercase tracking-wider mt-0.5">Nilgiri Butter</p>
                <p className="text-[10px] sm:text-[11px] text-[#A87952] hidden sm:block">Zero palm oil & trans-fat</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#3B241C]">48 Hr</p>
                <p className="text-[10px] sm:text-xs font-semibold text-[#70452F] uppercase tracking-wider mt-0.5">Fresh Baking</p>
                <p className="text-[10px] sm:text-[11px] text-[#A87952] hidden sm:block">Shipped straight from hills</p>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="relative mx-auto max-w-sm sm:max-w-md lg:max-w-none">
              
              {/* Outer Decorative Glow */}
              <div className="absolute -inset-2 sm:-inset-3 rounded-3xl bg-gradient-to-tr from-[#C69A55]/30 to-[#3B241C]/20 blur-xl -z-10" />

              {/* Main Visual Box */}
              <div className="relative rounded-3xl overflow-hidden bg-[#FFF9F0] p-2.5 sm:p-3 shadow-warm-lg border-2 border-[#C69A55]/40">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3.8] sm:aspect-[4/4.5] group">
                  <img
                    src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80"
                    alt="Original Ooty Wood Fired Varkey"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3B241C]/90 via-transparent to-black/20" />

                  {/* Top Badge: Fresh Batch */}
                  <div className="absolute top-3 left-3 bg-[#FFF9F0]/95 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md border border-[#C69A55]/40">
                    <Flame className="w-3 h-3 text-amber-600 fill-amber-500 animate-pulse" />
                    <span className="text-[11px] font-bold text-[#3B241C]">Wood-Fired Batch</span>
                  </div>

                  {/* Top Right: Rating */}
                  <div className="absolute top-3 right-3 bg-[#3B241C]/90 text-[#FFF9F0] backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 text-[11px] font-bold border border-[#C69A55]/40 shadow-md">
                    <span className="text-[#C69A55]">★</span>
                    <span>4.9 (380+)</span>
                  </div>

                  {/* Bottom Feature Card Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-[#FFF9F0]/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl border border-[#C69A55]/40 shadow-warm">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-[#C69A55] bg-[#3B241C] px-2 py-0.5 rounded">
                          Signature Craft
                        </span>
                        <h2 className="font-serif text-base sm:text-lg font-bold text-[#3B241C] mt-0.5 sm:mt-1">
                          Original Ooty Crispy Varkey
                        </h2>
                        <p className="text-[11px] sm:text-xs text-[#70452F]">
                          400g Airtight Aroma Fresh Box
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-[11px] sm:text-xs text-[#A87952] line-through block">₹220</span>
                        <span className="text-lg sm:text-xl font-black text-[#3B241C]">₹180</span>
                      </div>
                    </div>

                    <div className="mt-2.5 pt-2.5 sm:mt-3 sm:pt-3 border-t border-[#A87952]/20 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1 text-[10px] sm:text-[11px] text-[#70452F] font-medium">
                        <Clock className="w-3 h-3 text-[#C69A55]" />
                        <span>Baked daily at 6 AM in Ooty</span>
                      </div>
                      <button
                        onClick={() => addToCart(signatureVarkey, 1)}
                        className="bg-[#C69A55] hover:bg-[#A87952] text-[#3B241C] hover:text-[#FFF9F0] font-bold text-[11px] sm:text-xs px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-colors shadow-sm flex items-center gap-1 shrink-0"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Add to Box</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>

              {/* Floating Pill: Nilgiri Chai Pairing */}
              <div className="absolute -bottom-4 -left-3 sm:-bottom-6 sm:-left-6 bg-[#3B241C] text-[#FFF9F0] p-2.5 sm:p-3.5 rounded-2xl shadow-warm-lg border border-[#C69A55] hidden sm:flex items-center gap-2.5">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#C69A55]/20 flex items-center justify-center text-lg sm:text-xl">
                  ☕
                </div>
                <div>
                  <p className="text-xs font-bold text-[#FFF9F0]">The 2-Second Dip</p>
                  <p className="text-[10px] sm:text-[11px] text-[#F7EBD7]/80">Guaranteed crisp, never soggy!</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
