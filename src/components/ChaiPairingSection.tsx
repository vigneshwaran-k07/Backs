import React from 'react';
import { Coffee, Sparkles } from 'lucide-react';

export const ChaiPairingSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Brew Nilgiri Tea',
      desc: 'Boil rich Nilgiri Orthodox Leaf tea with fresh full-cream milk, crushed green cardamom & ginger.',
    },
    {
      num: '02',
      title: 'The 2-Second Dip',
      desc: 'Submerge half the varkey into steaming hot chai for exactly 2 seconds. No more, no less.',
    },
    {
      num: '03',
      title: 'The Magic Crunch',
      desc: 'Notice how the interior absorbs the aromatic chai while the outer 72 layers remain triumphantly crispy!',
    },
  ];

  return (
    <section id="tea-pairing" className="py-16 bg-[#3B241C] text-[#FFF9F0] border-b border-[#C69A55]/30 relative overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C69A55]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#70452F]/40 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Description */}
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 bg-[#C69A55]/20 border border-[#C69A55]/40 px-3.5 py-1.5 rounded-full text-xs font-bold text-[#C69A55] uppercase tracking-wider">
              <Coffee className="w-3.5 h-3.5" />
              <span>The Nilgiri Tea Ritual</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#FFF9F0] leading-snug">
              Why Ooty Varkey <br />
              <span className="text-[#C69A55] italic">Never Sinks</span> in Your Chai
            </h2>

            <p className="text-sm text-[#F7EBD7]/85 leading-relaxed">
              Unlike ordinary biscuits that turn into soggy mush at the bottom of your cup, genuine Ooty Varkey has 72 air-honeycomb layers baked with hill butter. It absorbs the warm spiced tea while holding its structural crunch!
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-[#C69A55]">
              <Sparkles className="w-4 h-4" />
              <span className="font-semibold">Over 10,000 cups of morning chai enjoyed daily with our varkey.</span>
            </div>
          </div>

          {/* Right Column: 3 Step Interactive Card */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {steps.map((st) => (
                <div
                  key={st.num}
                  className="bg-[#FFF9F0]/5 backdrop-blur-sm p-6 rounded-2xl border border-[#C69A55]/30 hover:border-[#C69A55] hover:bg-[#FFF9F0]/10 transition-all duration-300 group"
                >
                  <span className="font-serif text-3xl font-black text-[#C69A55] block group-hover:scale-110 transition-transform">
                    {st.num}
                  </span>
                  <h3 className="font-serif text-base font-bold text-[#FFF9F0] mt-3">
                    {st.title}
                  </h3>
                  <p className="text-xs text-[#F7EBD7]/70 mt-2 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
