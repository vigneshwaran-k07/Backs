import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Sparkles, Award } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BUSINESS } from '../config/business';

interface NavbarProps {
  onNavigateSection: (sectionId: string) => void;
  onGoHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigateSection,
  onGoHome,
}) => {
  const { totalItemsCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Bakery Menu', section: 'products' },
    { label: '1928 Story', section: 'story' },
    { label: 'Chai Ritual', section: 'tea-pairing' },
    { label: 'Reviews', section: 'reviews' },
  ];

  const handleBrandClick = () => {
    onGoHome();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="w-full sticky top-0 z-40 bg-[#FFF9F0] border-b border-[#A87952]/20 shadow-xs overflow-visible">
      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 overflow-visible">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4 w-full overflow-visible">
          
          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-9 h-9 flex items-center justify-center text-[#3B241C] hover:bg-[#F7EBD7] rounded-xl transition-colors shrink-0"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Brand Logo - Perfectly sized, never truncated */}
          <div 
            onClick={handleBrandClick}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group select-none shrink-0"
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#3B241C] flex items-center justify-center border-2 border-[#C69A55] shadow-md group-hover:scale-105 transition-transform shrink-0">
              <span className="text-base sm:text-xl leading-none">🥐</span>
            </div>

            {/* Mobile clean view (Fits on every phone with 0 truncation) */}
            <div className="sm:hidden flex flex-col justify-center leading-none">
              <span className="font-serif text-sm font-black tracking-tight text-[#3B241C] whitespace-nowrap group-hover:text-[#70452F] transition-colors">
                {BUSINESS.name.toUpperCase()}
              </span>
              <span className="text-[9px] tracking-wider uppercase text-[#A87952] font-bold mt-0.5 whitespace-nowrap">
                UPPER BAZAR
              </span>
            </div>

            {/* Tablet & Desktop full view */}
            <div className="hidden sm:flex flex-col justify-center">
              <div className="flex items-center gap-1.5 leading-tight">
                <span className="font-serif text-lg lg:text-xl font-black tracking-tight text-[#3B241C] whitespace-nowrap group-hover:text-[#70452F] transition-colors">
                  {BUSINESS.name.toUpperCase()}
                </span>
                <span className="text-[9px] bg-[#C69A55]/20 text-[#70452F] font-bold px-1.5 py-0.2 rounded border border-[#C69A55]/40 leading-normal shrink-0">
                  1928
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] tracking-widest uppercase text-[#A87952] font-semibold whitespace-nowrap">
                Famous for {BUSINESS.famousFor}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-bold text-[#70452F]">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => {
                  onGoHome();
                  setTimeout(() => {
                    onNavigateSection(link.section);
                  }, 50);
                }}
                className="hover:text-[#C69A55] transition-colors relative py-1 tracking-wide whitespace-nowrap after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#C69A55] hover:after:w-full after:transition-all cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Action Area: Cart Button with visible badge */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0 overflow-visible">
            {/* Cart Trigger Button with 100% visible count badge */}
            <div className="relative shrink-0 overflow-visible py-1">
              <button
                onClick={() => setIsCartOpen(true)}
                className="w-10 h-10 sm:w-11 sm:h-11 bg-[#3B241C] hover:bg-[#70452F] text-[#FFF9F0] rounded-full shadow-warm transition-all transform active:scale-95 group border border-[#C69A55]/40 flex items-center justify-center cursor-pointer"
                aria-label="View Cart"
                title="View Cart"
              >
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 text-[#C69A55] group-hover:scale-110 transition-transform" />
              </button>

              {/* Cart Count Badge - Always visible, never clipped at top */}
              {totalItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C69A55] text-[#3B241C] text-[10px] sm:text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce border-2 border-[#FFF9F0] pointer-events-none z-30">
                  {totalItemsCount}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFF9F0] border-t border-[#A87952]/20 px-4 sm:px-6 py-4 sm:py-5 shadow-warm-lg animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-2.5">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onGoHome();
                  setTimeout(() => {
                    onNavigateSection(link.section);
                  }, 50);
                }}
                className="flex items-center justify-between text-left py-2 text-sm sm:text-base font-semibold text-[#3B241C] hover:text-[#C69A55] border-b border-[#F7EBD7]"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#A87952]">→</span>
              </button>
            ))}
            <div className="pt-2 flex flex-col gap-2 text-xs text-[#70452F]">
              <div className="flex items-center gap-2 text-emerald-800 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
                <Sparkles className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>Wood-fired morning batch packing now in Ooty.</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 text-[#3B241C] bg-[#F7EBD7] rounded-lg">
                <Award className="w-4 h-4 text-[#C69A55] shrink-0" />
                <span>GI Tagged & Nilgiri Heritage Certified</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
