import React from 'react';
import { Order } from '../../types';

export const PageHeader: React.FC<{ title: string; subtitle?: string; action?: React.ReactNode }> = ({ title, subtitle, action }) => (
  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
    <div>
      <h1 className="font-serif text-2xl sm:text-3xl font-bold">{title}</h1>
      {subtitle && <p className="text-xs sm:text-sm text-[#70452F] mt-1">{subtitle}</p>}
    </div>
    {action}
  </div>
);

export const Card: React.FC<{ className?: string; title?: string; children: React.ReactNode }> = ({ className = '', title, children }) => (
  <section className={`bg-[#FFF9F0] border border-[#A87952]/20 rounded-2xl shadow-warm ${className}`}>
    {title && <h2 className="px-5 pt-4 pb-3 border-b border-[#A87952]/15 text-sm font-black tracking-wide uppercase text-[#70452F]">{title}</h2>}
    <div className="p-5">{children}</div>
  </section>
);

const STATUS_STYLE: Record<Order['status'], string> = {
  Confirmed: 'bg-blue-50 text-blue-800 border-blue-200',
  'Baking Fresh': 'bg-amber-50 text-amber-800 border-amber-200',
  Packed: 'bg-purple-50 text-purple-800 border-purple-200',
  Dispatched: 'bg-sky-50 text-sky-800 border-sky-200',
  Delivered: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

export const StatusBadge: React.FC<{ status: Order['status'] }> = ({ status }) => (
  <span className={`inline-block text-[11px] font-bold px-2.5 py-1 rounded-full border whitespace-nowrap ${STATUS_STYLE[status]}`}>{status}</span>
);

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' | 'danger' }> = ({
  variant = 'primary', className = '', ...rest
}) => {
  const v = {
    primary: 'bg-[#3B241C] text-[#FFF9F0] hover:bg-[#70452F]',
    ghost: 'bg-transparent text-[#3B241C] border border-[#A87952]/40 hover:bg-[#F7EBD7]',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  }[variant];
  return <button {...rest} className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${v} ${className}`} />;
};

export const Modal: React.FC<{ open: boolean; onClose: () => void; title: string; children: React.ReactNode; wide?: boolean }> = ({ open, onClose, title, children, wide }) => {
  React.useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}
        className={`bg-[#FFF9F0] rounded-2xl shadow-2xl w-full ${wide ? 'max-w-2xl' : 'max-w-md'} max-h-[90vh] overflow-y-auto`}>
        <div className="px-5 py-4 border-b border-[#A87952]/20 flex items-center justify-between sticky top-0 bg-[#FFF9F0]">
          <h3 className="font-serif font-bold text-lg">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="text-[#A87952] hover:text-[#3B241C] text-xl leading-none">×</button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
};
