import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Search, Pencil, Trash2 } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';
import { useToast } from '../../context/ToastContext';
import { Button, Card, Modal, PageHeader } from '../components/ui';
import { formatINR } from '../utils/format';
import { CATEGORY_OPTIONS } from '../utils/productForm';
import { Product } from '../../types';

export const ProductsPage: React.FC = () => {
  const { products, deleteProduct } = useAdmin();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [toDelete, setToDelete] = useState<Product | null>(null);

  const rows = useMemo(() => products.filter((p) =>
    (category === 'all' || p.category === category) &&
    `${p.name} ${p.tamilName ?? ''} ${p.id}`.toLowerCase().includes(query.trim().toLowerCase()),
  ), [products, query, category]);

  const catName = (id: string) => CATEGORY_OPTIONS.find((c) => c.value === id)?.label ?? id;

  return (
    <>
      <PageHeader title="Products" subtitle={`${products.length} products in catalogue`}
        action={<Button onClick={() => navigate('/admin/products/new')}><Plus className="w-4 h-4" /> Add Product</Button>} />

      <Card>
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#A87952] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or ID…"
              className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[#A87952]/30 bg-white text-sm outline-none focus:ring-2 focus:ring-[#C69A55]/30 focus:border-[#C69A55]" />
          </div>
          <select value={category} onChange={(e) => setCategory(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-[#A87952]/30 bg-white text-sm outline-none focus:ring-2 focus:ring-[#C69A55]/30">
            <option value="all">All categories</option>
            {CATEGORY_OPTIONS.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
          </select>
        </div>

        <div className="overflow-x-auto -mx-5">
          <table className="w-full text-sm min-w-[760px]">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wider text-[#A87952] border-y border-[#A87952]/15">
                <th className="px-5 py-2.5">Product</th><th className="px-3 py-2.5">Category</th>
                <th className="px-3 py-2.5">Price</th><th className="px-3 py-2.5">Rating</th>
                <th className="px-3 py-2.5">Stock</th><th className="px-5 py-2.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#A87952]/15">
              {rows.map((p) => (
                <tr key={p.id} className="hover:bg-[#F7EBD7]/50">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt="" className="w-11 h-11 rounded-lg object-cover bg-[#F7EBD7]" />
                      <div className="min-w-0">
                        <p className="font-bold truncate max-w-[240px]">{p.name}</p>
                        <p className="text-[11px] text-[#A87952]">{p.weight}{p.badge ? ` · ${p.badge}` : ''}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3 text-[#70452F]">{catName(p.category)}</td>
                  <td className="px-3 py-3 font-semibold">
                    {formatINR(p.price)}
                    {p.originalPrice && <span className="ml-1.5 text-[11px] line-through text-[#A87952]">{formatINR(p.originalPrice)}</span>}
                  </td>
                  <td className="px-3 py-3">★ {p.rating} <span className="text-[11px] text-[#A87952]">({p.reviewsCount})</span></td>
                  <td className="px-3 py-3">
                    <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${p.inStock ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                      {p.inStock ? 'In stock' : 'Out of stock'}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex justify-end gap-1.5">
                      <Link to={`/admin/products/${p.id}/edit`} aria-label={`Edit ${p.name}`} className="p-2 rounded-lg hover:bg-[#F7EBD7] text-[#70452F]"><Pencil className="w-4 h-4" /></Link>
                      <button onClick={() => setToDelete(p)} aria-label={`Delete ${p.name}`} className="p-2 rounded-lg hover:bg-red-50 text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr><td colSpan={6} className="px-5 py-10 text-center text-[#A87952]">No products match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal open={!!toDelete} onClose={() => setToDelete(null)} title="Delete product?">
        <p className="text-sm text-[#70452F]">“{toDelete?.name}” will be removed from the catalogue. This cannot be undone.</p>
        <div className="flex justify-end gap-2 mt-5">
          <Button variant="ghost" onClick={() => setToDelete(null)}>Cancel</Button>
          <Button variant="danger" onClick={() => {
            if (toDelete) { deleteProduct(toDelete.id); showToast('Product deleted', { description: toDelete.name, type: 'info' }); }
            setToDelete(null);
          }}>Delete</Button>
        </div>
      </Modal>
    </>
  );
};
