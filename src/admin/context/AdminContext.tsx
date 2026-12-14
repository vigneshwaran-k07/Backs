import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Order, Product } from '../../types';
import { PRODUCTS } from '../../data/products';
import { MOCK_ORDERS } from '../data/mockOrders';
import { slugify } from '../utils/format';

interface AdminContextType {
  products: Product[];
  orders: Order[];
  addProduct: (p: Omit<Product, 'id'>) => Product;
  updateProduct: (id: string, p: Omit<Product, 'id'>) => void;
  deleteProduct: (id: string) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

/** Static, in-memory admin data (resets on refresh). Swap with API calls later. */
export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);

  const addProduct: AdminContextType['addProduct'] = (data) => {
    const base = slugify(data.name) || 'product';
    let id = base; let n = 2;
    while (products.some((x) => x.id === id)) id = `${base}-${n++}`;
    const product = { ...data, id };
    setProducts((prev) => [product, ...prev]);
    return product;
  };

  const updateProduct: AdminContextType['updateProduct'] = (id, data) =>
    setProducts((prev) => prev.map((x) => (x.id === id ? { ...data, id } : x)));

  const deleteProduct = (id: string) => setProducts((prev) => prev.filter((x) => x.id !== id));

  const updateOrderStatus: AdminContextType['updateOrderStatus'] = (orderId, status) =>
    setOrders((prev) => prev.map((o) => (o.orderId === orderId ? { ...o, status } : o)));

  return (
    <AdminContext.Provider value={{ products, orders, addProduct, updateProduct, deleteProduct, updateOrderStatus }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
};
