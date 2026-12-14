import React from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingBag, IndianRupee, AlertTriangle } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { Card, PageHeader, StatusBadge } from '../components/ui';
import { formatDate, formatINR } from '../utils/format';

export const DashboardPage: React.FC = () => {
  const { products, orders } = useAdmin();
  const revenue = orders.reduce((a, o) => a + o.total, 0);
  const pending = orders.filter((o) => o.status !== 'Delivered').length;
  const outOfStock = products.filter((p) => !p.inStock).length;

  const stats = [
    { label: 'Total Products', value: products.length, icon: Package },
    { label: 'Total Orders', value: orders.length, icon: ShoppingBag },
    { label: 'Revenue', value: formatINR(revenue), icon: IndianRupee },
    { label: 'Open Orders', value: pending, icon: AlertTriangle, note: `${outOfStock} out of stock` },
  ];

  return (
    <>
      <PageHeader title="Dashboard" subtitle="Snapshot of your bakery store" />
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {stats.map(({ label, value, icon: Icon, note }) => (
          <Card key={label}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#A87952]">{label}</p>
                <p className="text-2xl font-black mt-1">{value}</p>
                {note && <p className="text-[11px] text-[#70452F] mt-0.5">{note}</p>}
              </div>
              <div className="w-9 h-9 rounded-xl bg-[#3B241C] text-[#C69A55] flex items-center justify-center"><Icon className="w-4 h-4" /></div>
            </div>
          </Card>
        ))}
      </div>

      <Card title="Recent Orders">
        <div className="overflow-x-auto -mx-5">
          <table className="w-full text-sm min-w-[560px]">
            <tbody className="divide-y divide-[#A87952]/15">
              {orders.slice(0, 5).map((o) => (
                <tr key={o.orderId}>
                  <td className="px-5 py-3 font-bold">{o.orderId}</td>
                  <td className="px-3 py-3">{o.shippingDetails.fullName}</td>
                  <td className="px-3 py-3 text-[#70452F]">{formatDate(o.createdAt)}</td>
                  <td className="px-3 py-3 font-semibold">{formatINR(o.total)}</td>
                  <td className="px-5 py-3 text-right"><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link to="/admin/orders" className="inline-block mt-4 text-xs font-bold text-[#70452F] hover:text-[#C69A55]">View all orders →</Link>
      </Card>
    </>
  );
};
