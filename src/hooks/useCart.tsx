'use client'; // 1. Bắt buộc

import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { Product, CartItem } from '@/types'; // Import từ file types chung

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string | number, skuId?: string | number) => void;
  updateQuantity: (productId: string | number, quantity: number, skuId?: string | number) => void;
  clearCart: () => void; // Thêm hàm xóa sạch giỏ khi thanh toán xong
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // 2. Load giỏ hàng từ LocalStorage khi trang vừa tải xong (Client side)
  useEffect(() => {
    const savedCart = localStorage.getItem('cartItems');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Lỗi đọc giỏ hàng:', error);
      }
    }
    setIsInitialized(true);
  }, []);

  // 3. Tự động lưu vào LocalStorage mỗi khi cartItems thay đổi
  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }
  }, [cartItems, isInitialized]);

  const addToCart = (product: Product, quantity: number = 1) => {
  setCartItems(prevItems => {
    console.log(prevItems);
    const existingItem = prevItems.find(item => {
      if (item.id !== product.id) return false;

      // Có SKU: so sánh ID SKU
      if (product.sku_id) {
        return item.sku_id === product.sku_id;
      }

      // Không có SKU: so sánh sản phẩm không có SKU
      return !item.sku_id;
    });

    if (existingItem) {
      return prevItems.map(item =>
        item.id === product.id &&
        item.sku_id === product.sku_id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    }

    return [...prevItems, { ...product, quantity }];
  });
};

  // Helper: kiểm tra một item có match với productId + skuId không
  const isSameCartItem = (
    item: CartItem,
    productId: string | number,
    skuId?: string | number
  ): boolean => {
    if (item.id !== productId) return false;
    // Có truyền skuId: so sánh chính xác theo SKU
    if (skuId !== undefined) return item.sku_id === skuId;
    // Không truyền skuId: chỉ match item không có SKU
    return !item.sku_id;
  };

  const removeFromCart = (productId: string | number, skuId?: string | number) => {
    setCartItems(prevItems =>
      prevItems.filter(item => !isSameCartItem(item, productId, skuId))
    );
  };

  const updateQuantity = (productId: string | number, quantity: number, skuId?: string | number) => {
    if (quantity <= 0) {
      removeFromCart(productId, skuId);
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          isSameCartItem(item, productId, skuId) ? { ...item, quantity } : item
        )
      );
    }
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cartItems');
  };

  // Tính toán
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};