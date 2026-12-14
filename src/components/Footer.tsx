import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ArrowRight } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export const Footer: React.FC = () => {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      showToast('Welcome to the Nilgiri Guild!', {
        description: 'Check your inbox for coupon code OOTY15 (15% OFF)',
        type: 'success',
      });
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#3B241C] text-[#FFF9F0] border-t-2 border-[#C69A55]/40 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter / Bakers Guild Row */}
        <div className="bg-[#70452F]/60 rounded-3xl p-8 sm:p-10 border border-[#C69A55]/30 mb-16 shadow-warm-lg flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center lg:text-left">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#C69A55] bg-[#3B241C] px-3 py-1 rounded-full border border-[#C69A55]/40">
              The Nilgiri Baker's Guild
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold mt-2 text-[#FFF9F0]">
              Unlock 15% Off Your First Fresh Wood-Oven Box
            </h3>
            <p className="text-xs sm:text-sm text-[#F7EBD7]/80 mt-1">
              Join 30,000+ tea lovers. Receive secret harvest plum cake alerts, festival gift boxes, and early morning batch updates.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full lg:w-auto flex flex-col sm:flex-row gap-2.5">
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#FFF9F0] text-xs text-[#3B241C] placeholder-[#70452F]/70 px-4 py-3.5 rounded-xl border border-[#C69A55]/40 focus:outline-none min-w-[260px]"
            />
            <button
              type="submit"
              className="bg-[#C69A55] hover:bg-[#A87952] text-[#3B241C] hover:text-[#FFF9F0] px-6 py-3.5 rounded-xl font-bold text-xs shadow-golden transition-all flex items-center justify-center gap-2 shrink-0"
            >
              <span>Get 15% Coupon</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* 4 Column Detailed Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#70452F]">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#FFF9F0] text-[#3B241C] flex items-center justify-center text-xl font-bold border-2 border-[#C69A55] shadow-md">
                🥐
              </div>
              <div>
                <span className="font-serif text-xl font-black tracking-tight text-[#FFF9F0]">
                  THE NILGIRI VARKEY CO.
                </span>
                <p className="text-[10px] tracking-widest uppercase text-[#C69A55] font-semibold">
                  Heritage Bakehouse Since 1928
                </p>
              </div>
            </div>

            <p className="text-xs text-[#F7EBD7]/80 leading-relaxed">
              Crafting South India's most celebrated wood-fired varkey, traditional butter biscuits, and spiced heritage cakes. Baked slow in Doddabetta clay hearths and delivered safely across India.
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-bold">
              <span className="bg-[#70452F] text-[#F7EBD7] px-2.5 py-1 rounded-md border border-[#A87952]/30">
                ✓ GI Tagged Product
              </span>
              <span className="bg-[#70452F] text-[#F7EBD7] px-2.5 py-1 rounded-md border border-[#A87952]/30">
                ✓ 100% Pure Butter
              </span>
              <span className="bg-[#70452F] text-[#F7EBD7] px-2.5 py-1 rounded-md border border-[#A87952]/30">
                ✓ Zero Preservatives
              </span>
            </div>
          </div>

          {/* Col 2: Bakery Catalog */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-sm font-bold text-[#C69A55] uppercase tracking-wider">
              Bakehouse Menu
            </h4>
            <ul className="space-y-2 text-xs text-[#F7EBD7]/80">
              <li><a href="#products" className="hover:text-[#C69A55] transition-colors">Original Ooty Varkey</a></li>
              <li><a href="#products" className="hover:text-[#C69A55] transition-colors">Jaggery & Cardamom Varkey</a></li>
              <li><a href="#products" className="hover:text-[#C69A55] transition-colors">Coonoor Butter Cookies</a></li>
              <li><a href="#products" className="hover:text-[#C69A55] transition-colors">Spiced Nilgiri Plum Cake</a></li>
              <li><a href="#products" className="hover:text-[#C69A55] transition-colors">Bakery Honey Cake</a></li>
              <li><a href="#products" className="hover:text-[#C69A55] transition-colors">Grand Heritage Gift Tin</a></li>
            </ul>
          </div>

          {/* Col 3: Heritage & Support */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold text-[#C69A55] uppercase tracking-wider">
              Our Locations & Hours
            </h4>
            <div className="space-y-2.5 text-xs text-[#F7EBD7]/80">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C69A55] shrink-0 mt-0.5" />
                <span>
                  <strong>Flagship Bakehouse:</strong><br />
                  Commercial Road, Charring Cross, Ooty, The Nilgiris - 643001
                </span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C69A55] shrink-0 mt-0.5" />
                <span>
                  <strong>Coonoor Tea Room:</strong><br />
                  Sim's Park Road, Coonoor - 643101
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C69A55] shrink-0" />
                <span>Daily 6:30 AM – 9:30 PM (Fresh morning batch at 7:30 AM)</span>
              </div>
            </div>
          </div>

          {/* Col 4: Contact & Helpline */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-sm font-bold text-[#C69A55] uppercase tracking-wider">
              Direct Order Support
            </h4>
            <div className="space-y-2 text-xs text-[#F7EBD7]/80">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C69A55] shrink-0" />
                <span>+91 94882 19280 / 0423-2441928</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C69A55] shrink-0" />
                <span>orders@nilgirivarkey.com</span>
              </div>
            </div>

            <div className="mt-4 p-3 rounded-xl bg-[#70452F] border border-[#A87952]/40 text-xs">
              <p className="font-bold text-[#FFF9F0]">Express Hill Courier Dispatch</p>
              <p className="text-[11px] text-[#F7EBD7]/70 mt-0.5">
                Orders dispatched via air/road express courier directly from Ooty to Tamil Nadu, Bangalore, Mumbai, Delhi, & Pan-India.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7EBD7]/60">
          <p>© {new Date().getFullYear()} The Nilgiri Varkey Co. All rights reserved. FSSAI Lic. No. 12419014000321.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="hover:text-[#C69A55] transition-colors cursor-pointer">FSSAI Certified</span>
            <span>•</span>
            <span className="hover:text-[#C69A55] transition-colors cursor-pointer">Shipping & Return Policy</span>
            <span>•</span>
            <span className="hover:text-[#C69A55] transition-colors cursor-pointer">Privacy Policy</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
