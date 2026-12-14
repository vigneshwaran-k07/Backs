import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { CartItem, Product, Order } from '../types';
import { useToast } from './ToastContext';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItemsCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  freeShippingThreshold: number;
  amountNeededForFreeShipping: number;
  appliedCoupon: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  
  // Modals & UI States
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;
  lastCompletedOrder: Order | null;
  setLastCompletedOrder: (order: Order | null) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const FREE_SHIPPING_THRESHOLD = 599;
const STANDARD_SHIPPING_FEE = 50;

const VALID_COUPONS: Record<string, { type: 'percent' | 'fixed' | 'shipping'; value: number; label: string }> = {
  'OOTY15': { type: 'percent', value: 15, label: '15% Off Nilgiri Welcome Offer' },
  'VARKEY10': { type: 'percent', value: 10, label: '10% Off Special Bakery Treat' },
  'FREESHIP': { type: 'shipping', value: 0, label: 'Free Express Nilgiri Delivery' },
};

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { showToast } = useToast();
  
  // Local storage initialization
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('nilgiri_varkey_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [lastCompletedOrder, setLastCompletedOrder] = useState<Order | null>(null);

  // Sync with localStorage
  useEffect(() => {
    try {
      localStorage.setItem('nilgiri_varkey_cart', JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [items]);

  const addToCart = (product: Product, quantity = 1) => {
    setItems((prevItems) => {
      const existing = prevItems.find((item) => item.product.id === product.id);
      if (existing) {
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { product, quantity }];
    });

    showToast(`Added to Box: ${product.name}`, {
      description: `${quantity} × ${product.weight} has been freshly added to your order`,
      type: 'success',
    });
  };

  const removeFromCart = (productId: string) => {
    const itemToRemove = items.find((item) => item.product.id === productId);
    setItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
    
    if (itemToRemove) {
      showToast(`Removed from Box`, {
        description: `${itemToRemove.product.name} removed`,
        type: 'info',
      });
    }
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    if (VALID_COUPONS[cleanCode]) {
      setAppliedCoupon(cleanCode);
      showToast(`Coupon "${cleanCode}" applied!`, {
        description: VALID_COUPONS[cleanCode].label,
        type: 'success',
      });
      return true;
    } else {
      showToast('Invalid Coupon Code', {
        description: 'Try "OOTY15", "VARKEY10" or "FREESHIP"',
        type: 'error',
      });
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    showToast('Coupon removed', { type: 'info' });
  };

  // Calculations
  const totalItemsCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const isFreeShippingByValue = subtotal >= FREE_SHIPPING_THRESHOLD;
  const isFreeShippingByCoupon = appliedCoupon === 'FREESHIP';
  
  let shipping = 0;
  if (items.length > 0) {
    if (isFreeShippingByValue || isFreeShippingByCoupon) {
      shipping = 0;
    } else {
      shipping = STANDARD_SHIPPING_FEE;
    }
  }

  let discount = 0;
  if (appliedCoupon && VALID_COUPONS[appliedCoupon]) {
    const coupon = VALID_COUPONS[appliedCoupon];
    if (coupon.type === 'percent') {
      discount = Math.round((subtotal * coupon.value) / 100);
    }
  }

  const total = Math.max(0, subtotal - discount + shipping);
  const amountNeededForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItemsCount,
        subtotal,
        discount,
        shipping,
        total,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        amountNeededForFreeShipping,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        quickViewProduct,
        setQuickViewProduct,
        lastCompletedOrder,
        setLastCompletedOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
