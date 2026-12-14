import React, { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { BUSINESS } from '../../config/business';
import { LayoutDashboard, Package, Truck, Store, Menu, X } from 'lucide-react';

const NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Products', icon: Package, end: false },
  { to: '/admin/orders', label: 'Orders & Tracking', icon: Truck, end: false },
];

export const AdminLayout: React.FC = () => {
  const [open, setOpen] = useState(false);

  const sidebar = (
    <div className="h-full flex flex-col bg-[#3B241C] text-[#F7EBD7]">
      <div className="h-16 px-5 flex items-center gap-3 border-b border-[#C69A55]/20">
        <div className="w-9 h-9 rounded-full bg-[#FFF9F0] border-2 border-[#C69A55] flex items-center justify-center">🥐</div>
        <div className="leading-tight">
          <p className="font-serif font-black text-sm">{BUSINESS.name}</p>
          <p className="text-[10px] uppercase tracking-widest text-[#C69A55] font-bold">Admin Console</p>
        </div>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                isActive ? 'bg-[#C69A55] text-[#3B241C]' : 'hover:bg-white/10'}`}>
            <Icon className="w-4 h-4" /> {label}
          </NavLink>
        ))}
      </nav>
      <Link to="/" className="m-3 flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold border border-[#C69A55]/40 text-[#C69A55] hover:bg-[#C69A55]/10">
        <Store className="w-4 h-4" /> View storefront
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7EBD7] text-[#3B241C] lg:pl-64">
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-64 z-30">{sidebar}</aside>

      {open && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-64 shadow-2xl">{sidebar}</div>
          <button aria-label="Close menu" className="flex-1 bg-black/40" onClick={() => setOpen(false)} />
        </div>
      )}

      <header className="lg:hidden sticky top-0 z-40 h-14 bg-[#FFF9F0] border-b border-[#A87952]/20 flex items-center gap-3 px-4">
        <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="p-1.5 rounded-lg hover:bg-[#F7EBD7]">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
        <span className="font-serif font-black text-sm">Admin Console</span>
      </header>

      <main className="p-4 sm:p-6 lg:p-8 max-w-[1400px]">
        <Outlet />
      </main>
    </div>
  );
};
