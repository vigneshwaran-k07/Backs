import React, { useMemo, useState } from 'react';
import { Search, Eye, Check } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { useToast } from '../../context/ToastContext';
import { Card, Modal, PageHeader, StatusBadge } from '../components/ui';
import { ORDER_STATUSES } from '../data/mockOrders';
import { formatDate, formatINR } from '../utils/format';
import { Order } from '../../types';

const PAYMENT_LABEL: Record<Order['paymentMethod'], string> = { upi: 'UPI', card: 'Card', cod: 'Cash on Delivery', netbanking: 'Net Banking' };

export const OrdersPage: React.FC = () => {
  const { orders, updateOrderStatus } = useAdmin();
  const { showToast } = useToast();
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<'all' | Order['status']>('all');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = orders.find((o) => o.orderId === selectedId) ?? null;

  const rows = useMemo(() => orders.filter((o) =>
    (status === 'all' || o.status === status) &&
    `${o.orderId} ${o.shippingDetails.fullName}`.toLowerCase().includes(query.trim().toLowerCase()),
  ), [orders, query, status]);

  const change = (o: Order, next: Order['status']) => {
    updateOrderStatus(o.orderId, next);
    showToast(`${o.orderId} → ${next}`, { description: 'Tracking status updated' });
  };

  return (
    <>
      <PageHeader title="Orders & Tracking" subtitle="Update the stage of each order — customers see it on their tracking timeline" />
      <Card>
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#A87952] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search order ID or customer…"
              className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[#A87952]/30 bg-white text-sm outline-none focus:ring-2 focus:ring-[#C69A55]/30 focus:border-[#C69A55]" />
          </div>
          <select value={status} onChange={(e) => setStatus(e.target.value as typeof status)}
            className="px-3.5 py-2.5 rounded-xl border border-[#A87952]/30 bg-white text-sm outline-none focus:ring-2 focus:ring-[#C69A55]/30">
            <option value="all">All statuses</option>
            {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto -mx-5">
          <table className="w-full text-sm min-w-[820px]">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wider text-[#A87952] border-y border-[#A87952]/15">
                <th className="px-5 py-2.5">Order</th><th className="px-3 py-2.5">Customer</th><th className="px-3 py-2.5">Date</th>
                <th className="px-3 py-2.5">Items</th><th className="px-3 py-2.5">Total</th><th className="px-3 py-2.5">Payment</th>
                <th className="px-3 py-2.5">Status</th><th className="px-5 py-2.5 text-right">View</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#A87952]/15">
              {rows.map((o) => (
                <tr key={o.orderId} className="hover:bg-[#F7EBD7]/50">
                  <td className="px-5 py-3 font-bold">{o.orderId}</td>
                  <td className="px-3 py-3">{o.shippingDetails.fullName}<p className="text-[11px] text-[#A87952]">{o.shippingDetails.city}</p></td>
                  <td className="px-3 py-3 text-[#70452F]">{formatDate(o.createdAt)}</td>
                  <td className="px-3 py-3">{o.items.reduce((a, i) => a + i.quantity, 0)}</td>
                  <td className="px-3 py-3 font-semibold">{formatINR(o.total)}</td>
                  <td className="px-3 py-3 text-[#70452F]">{PAYMENT_LABEL[o.paymentMethod]}</td>
                  <td className="px-3 py-3">
                    <select value={o.status} onChange={(e) => change(o, e.target.value as Order['status'])} aria-label={`Status for ${o.orderId}`}
                      className="text-xs font-bold px-2.5 py-1.5 rounded-lg border border-[#A87952]/30 bg-white outline-none focus:ring-2 focus:ring-[#C69A55]/30">
                      {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button onClick={() => setSelectedId(o.orderId)} aria-label={`View ${o.orderId}`} className="p-2 rounded-lg hover:bg-[#F7EBD7] text-[#70452F]"><Eye className="w-4 h-4" /></button>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan={8} className="px-5 py-10 text-center text-[#A87952]">No orders found.</td></tr>}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={!!selected} onClose={() => setSelectedId(null)} title={selected ? `Order ${selected.orderId}` : ''} wide>
        {selected && (
          <div className="space-y-5">
            {/* Tracking timeline */}
            <ol className="flex items-start">
              {ORDER_STATUSES.map((s, i) => {
                const current = ORDER_STATUSES.indexOf(selected.status);
                const done = i <= current;
                return (
                  <li key={s} className="flex-1 flex flex-col items-center text-center relative">
                    {i > 0 && <span className={`absolute top-3.5 right-1/2 w-full h-0.5 ${i <= current ? 'bg-[#C69A55]' : 'bg-[#A87952]/25'}`} />}
                    <button onClick={() => change(selected, s)} aria-label={`Set status ${s}`}
                      className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black border-2 transition-colors ${done ? 'bg-[#3B241C] border-[#C69A55] text-[#C69A55]' : 'bg-[#FFF9F0] border-[#A87952]/30 text-[#A87952]'}`}>
                      {done ? <Check className="w-3.5 h-3.5" /> : i + 1}
                    </button>
                    <span className={`mt-1.5 text-[10px] sm:text-[11px] font-bold leading-tight ${done ? 'text-[#3B241C]' : 'text-[#A87952]'}`}>{s}</span>
                  </li>
                );
              })}
            </ol>

            <div className="grid sm:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl bg-[#F7EBD7]/60 p-4">
                <p className="text-[11px] font-black uppercase tracking-wider text-[#A87952] mb-1.5">Ship to</p>
                <p className="font-bold">{selected.shippingDetails.fullName}</p>
                <p className="text-[#70452F]">{selected.shippingDetails.address}, {selected.shippingDetails.city}, {selected.shippingDetails.state} – {selected.shippingDetails.pincode}</p>
                <p className="text-[#70452F]">{selected.shippingDetails.phone} · {selected.shippingDetails.email}</p>
              </div>
              <div className="rounded-xl bg-[#F7EBD7]/60 p-4">
                <p className="text-[11px] font-black uppercase tracking-wider text-[#A87952] mb-1.5">Summary</p>
                <p>Placed: <b>{formatDate(selected.createdAt)}</b></p>
                <p>Payment: <b>{PAYMENT_LABEL[selected.paymentMethod]}</b></p>
                <p>ETA: <b>{selected.estimatedDelivery}</b></p>
                <p className="mt-1"><StatusBadge status={selected.status} /></p>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-black uppercase tracking-wider text-[#A87952] mb-2">Items</p>
              <ul className="divide-y divide-[#A87952]/15 text-sm">
                {selected.items.map((it) => (
                  <li key={it.product.id} className="py-2 flex justify-between gap-3">
                    <span>{it.product.name} <span className="text-[#A87952]">× {it.quantity}</span></span>
                    <span className="font-semibold">{formatINR(it.product.price * it.quantity)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 text-sm space-y-1 text-right">
                <p>Subtotal: {formatINR(selected.subtotal)}</p>
                <p>Shipping: {selected.shipping ? formatINR(selected.shipping) : 'Free'}</p>
                <p className="font-black text-base">Total: {formatINR(selected.total)}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};
