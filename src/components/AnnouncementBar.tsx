import React from 'react';
import { Sparkles, Truck, Phone } from 'lucide-react';
import { BUSINESS } from '../config/business';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-[#3B241C] text-[#FFF9F0] text-xs py-1.5 sm:py-2 border-b border-[#C69A55]/30 overflow-hidden w-full">
      {/* Mobile Continuous Smooth Marquee Ticker */}
      <div className="sm:hidden w-full overflow-hidden flex items-center">
        <div className="animate-marquee flex items-center gap-6 text-[11px] font-semibold text-[#F7EBD7]">
          {/* Loop Segment 1 */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-[#C69A55] text-[#3B241C] px-2 py-0.5 rounded-full text-[9px] font-black tracking-wider uppercase shrink-0">
              <Sparkles className="w-2.5 h-2.5" /> Daily Fresh
            </span>
            <span>
              Ooty Wood-Oven Batch Ready! Use code <strong className="text-[#C69A55] underline">OOTY15</strong> for 15% OFF
            </span>
            <span className="text-[#C69A55] mx-2">•</span>
            <span className="flex items-center gap-1 text-[#F7EBD7]">
              <Truck className="w-3 h-3 text-[#C69A55]" />
              Free Delivery over ₹599
            </span>
            <span className="text-[#C69A55] mx-2">•</span>
            <span>Handcrafted in Ooty Since 1928</span>
          </div>

          <span className="text-[#C69A55] mx-4">✦</span>

          {/* Loop Segment 2 (Duplicate for continuous loop) */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 bg-[#C69A55] text-[#3B241C] px-2 py-0.5 rounded-full text-[9px] font-black tracking-wider uppercase shrink-0">
              <Sparkles className="w-2.5 h-2.5" /> Daily Fresh
            </span>
            <span>
              Ooty Wood-Oven Batch Ready! Use code <strong className="text-[#C69A55] underline">OOTY15</strong> for 15% OFF
            </span>
            <span className="text-[#C69A55] mx-2">•</span>
            <span className="flex items-center gap-1 text-[#F7EBD7]">
              <Truck className="w-3 h-3 text-[#C69A55]" />
              Free Delivery over ₹599
            </span>
            <span className="text-[#C69A55] mx-2">•</span>
            <span>Handcrafted in Ooty Since 1928</span>
          </div>
        </div>
      </div>

      {/* Desktop & Tablet Clean Static Layout */}
      <div className="hidden sm:flex max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 bg-[#C69A55] text-[#3B241C] px-2 py-0.5 rounded-full text-[10px] font-black tracking-wider uppercase shrink-0">
            <Sparkles className="w-3 h-3" /> Daily Fresh
          </span>
          <span className="font-medium text-xs text-[#F7EBD7]">
            Morning Nilgiri Wood-Fired Batch Ready! Use coupon <strong className="text-[#C69A55] underline">OOTY15</strong> for 15% OFF
          </span>
        </div>

        <div className="flex items-center gap-4 text-[11px] text-[#F7EBD7]/80">
          <span className="flex items-center gap-1">
            <Truck className="w-3.5 h-3.5 text-[#C69A55]" />
            Free Pan-India Delivery over ₹599
          </span>
          <span className="hidden md:flex items-center gap-1 border-l border-[#A87952]/40 pl-4">
            <Phone className="w-3 h-3 text-[#C69A55]" />
            <a href={BUSINESS.phoneHref} className="hover:text-[#C69A55]">Call: {BUSINESS.phone}</a>
          </span>
        </div>
      </div>
    </div>
  );
};
