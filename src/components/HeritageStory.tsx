import React from 'react';
import { Award, Flame, Mountain, History } from 'lucide-react';

export const HeritageStory: React.FC = () => {
  return (
    <section id="story" className="py-20 bg-gradient-to-b from-[#F7EBD7] to-[#FFF9F0] border-b border-[#A87952]/20 relative overflow-hidden">
      {/* Decorative background watermark */}
      <div className="absolute right-0 bottom-0 text-[180px] font-serif font-black text-[#A87952]/5 select-none pointer-events-none leading-none">
        1928
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#FFF9F0] border border-[#C69A55]/40 px-3.5 py-1.5 rounded-full shadow-sm mb-4">
            <History className="w-3.5 h-3.5 text-[#C69A55]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#70452F]">
              The Legend of Nilgiri Baking
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3B241C] tracking-tight">
            How a French Puff Pastry became <br />
            <span className="text-[#70452F] italic">Ooty's Soul Food</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-[#70452F] leading-relaxed">
            In 1928, deep in the chilly Nilgiri mist, local Tamil master bakers blended colonial European laminating techniques with hill-station mountain spring water, raw cane sugar, and firewood clay ovens. The result was <strong>Varkey</strong> — crunchy, airy, and utterly irreplaceable.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Visual Collage */}
          <div className="lg:col-span-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-warm border border-[#C69A55]/30 aspect-[3/4]">
                  <img
                    src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80"
                    alt="Wood fired hearth baking"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 rounded-2xl bg-[#3B241C] text-[#FFF9F0] border border-[#C69A55]/40">
                  <p className="font-serif text-2xl font-bold text-[#C69A55]">2,240m</p>
                  <p className="text-xs font-medium text-[#F7EBD7]">Nilgiri Altitude</p>
                  <p className="text-[11px] text-[#F7EBD7]/70 mt-1">
                    Cool, rarefied mountain air slows dough fermentation, creating 72 crisp layers that never turn soggy.
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-6">
                <div className="p-4 rounded-2xl bg-[#FFF9F0] border border-[#A87952]/30 shadow-sm">
                  <p className="font-serif text-2xl font-bold text-[#3B241C]">95+ Yrs</p>
                  <p className="text-xs font-bold text-[#70452F]">Continuous Wood Hearth</p>
                  <p className="text-[11px] text-[#A87952] mt-1">
                    Fired strictly with aged Nilgiri eucalyptus firewood logs for the unmistakable smoky aroma.
                  </p>
                </div>
                <div className="rounded-2xl overflow-hidden shadow-warm border border-[#C69A55]/30 aspect-[3/4]">
                  <img
                    src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=600&q=80"
                    alt="Hand-churned butter cookies"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Story Pillars */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="bg-[#FFF9F0] p-6 rounded-2xl border border-[#A87952]/20 shadow-sm hover:border-[#C69A55] transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#3B241C] text-[#C69A55] flex items-center justify-center shrink-0">
                  <Mountain className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#3B241C]">
                    1. The Hill Water & Climate Secret
                  </h4>
                  <p className="text-xs text-[#70452F] mt-1 leading-relaxed">
                    Many have tried baking Ooty Varkey in Chennai or Bangalore, but failed. The mineral-rich mountain spring water of Doddabetta and Ooty's cold, crisp 15°C mornings give our yeast starter an exceptional natural rise.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#FFF9F0] p-6 rounded-2xl border border-[#A87952]/20 shadow-sm hover:border-[#C69A55] transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#3B241C] text-[#C69A55] flex items-center justify-center shrink-0">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#3B241C]">
                    2. Wood-Fired Clay Hearth (விறகு அடுப்பு)
                  </h4>
                  <p className="text-xs text-[#70452F] mt-1 leading-relaxed">
                    Unlike modern electric convection ovens that dehydrate dough quickly, our clay ovens retain natural steam while sealing in the caramelized crunch of durum semolina and cultured dairy butter.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#FFF9F0] p-6 rounded-2xl border border-[#A87952]/20 shadow-sm hover:border-[#C69A55] transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#3B241C] text-[#C69A55] flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#3B241C]">
                    3. Protected Geographical Indication (GI Tagged)
                  </h4>
                  <p className="text-xs text-[#70452F] mt-1 leading-relaxed">
                    Ooty Varkey holds the prestigious GI recognition, certifying its authentic regional heritage. When you order from us, you receive certified genuine Nilgiri bakehouse goodness.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
