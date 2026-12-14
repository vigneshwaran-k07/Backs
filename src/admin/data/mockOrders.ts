import { Order, ShippingDetails } from '../../types';
import { PRODUCTS } from '../../data/products';

const p = (i: number) => PRODUCTS[i % PRODUCTS.length];

const ship = (fullName: string, city: string, state: string, pincode: string): ShippingDetails => ({
  fullName, phone: '9876543210', email: `${fullName.split(' ')[0].toLowerCase()}@example.com`,
  address: '12, Commercial Road', city, state, pincode,
});

const mk = (
  orderId: string, createdAt: string, status: Order['status'], payment: Order['paymentMethod'],
  lines: [number, number][], shipping: ShippingDetails,
): Order => {
  const items = lines.map(([i, q]) => ({ product: p(i), quantity: q }));
  const subtotal = items.reduce((a, it) => a + it.product.price * it.quantity, 0);
  const fee = subtotal >= 599 ? 0 : 50;
  return {
    orderId, createdAt, items, subtotal, discount: 0, shipping: fee, total: subtotal + fee,
    shippingDetails: shipping, paymentMethod: payment, status, estimatedDelivery: '3-5 business days',
  };
};

export const MOCK_ORDERS: Order[] = [
  mk('NIL-849201', '2026-12-09T10:20:00', 'Confirmed', 'upi', [[0, 2], [4, 1]], ship('Arun Kumar', 'Chennai', 'Tamil Nadu', '600001')),
  mk('NIL-849188', '2026-12-08T16:45:00', 'Baking Fresh', 'card', [[1, 3]], ship('Priya Nair', 'Coimbatore', 'Tamil Nadu', '641001')),
  mk('NIL-849160', '2026-12-08T09:10:00', 'Packed', 'cod', [[2, 1], [0, 1]], ship('Karthik S', 'Bengaluru', 'Karnataka', '560001')),
  mk('NIL-849121', '2026-12-06T13:30:00', 'Dispatched', 'upi', [[5, 2], [3, 2]], ship('Meena Iyer', 'Madurai', 'Tamil Nadu', '625001')),
  mk('NIL-849077', '2026-12-04T11:05:00', 'Delivered', 'card', [[0, 4]], ship('Rahul Verma', 'Hyderabad', 'Telangana', '500001')),
  mk('NIL-849012', '2026-12-02T18:25:00', 'Delivered', 'cod', [[6, 1], [1, 1]], ship('Divya R', 'Ooty', 'Tamil Nadu', '643001')),
];

export const ORDER_STATUSES: Order['status'][] = ['Confirmed', 'Baking Fresh', 'Packed', 'Dispatched', 'Delivered'];
