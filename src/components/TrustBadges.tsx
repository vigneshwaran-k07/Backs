import React from 'react';
import { Flame, ShieldCheck, Truck, Sparkles } from 'lucide-react';

export const TrustBadges: React.FC = () => {
  const badges = [
    {
      icon: Flame,
      title: 'Wood-Fired Hearth',
      tamil: 'பாரம்பரிய விறகு அடுப்பு',
      desc: 'Slowly baked in century-old clay ovens with Nilgiri eucalyptus wood.',
    },
    {
      icon: Sparkles,
      title: 'Pure Hill Butter',
      tamil: 'தூய வெண்ணெய்',
      desc: 'Hand-churned mountain dairy butter. 0% palm oil, 0% trans-fats.',
    },
    {
      icon: ShieldCheck,
      title: 'Crush-Proof Packing',
      tamil: 'பாதுகாப்பான பேக்கிங்',
      desc: 'Air-tight sealed tins ensure you receive 100% crispy, whole pieces.',
    },
    {
      icon: Truck,
      title: 'Shipped from Ooty',
      tamil: 'நேரடி ஊட்டி சப்ளை',
      desc: 'Direct express dispatch from our Charring Cross bakery in the hills.',
    },
  ];

  return (
    <section className="bg-[#FFF9F0] py-10 border-b border-[#A87952]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-4 p-5 rounded-2xl bg-[#F7EBD7]/60 border border-[#A87952]/20 hover:border-[#C69A55] transition-all hover:shadow-warm group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#3B241C] text-[#C69A55] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-bold text-[#3B241C]">
                    {item.title}
                  </h3>
                  <p className="text-[11px] font-semibold text-[#A87952] mb-1">
                    {item.tamil}
                  </p>
                  <p className="text-xs text-[#70452F] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
