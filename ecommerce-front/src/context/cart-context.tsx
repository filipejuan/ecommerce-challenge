"use client";

import { Product } from "@/data/types/product";
import { ReactNode, createContext, useContext, useMemo, useState } from "react";

type CartItem = {
  product: Product;
  quantity: number;
};

export type CartState = Record<string, CartItem>;

interface CartContextType {
  items: CartState;
  addToCart: (product: Product) => void;
  changeQty: (productId: string, increase: boolean) => void;
  total: number;
}

const CartContext = createContext({} as CartContextType);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartState>({});

  function addToCart(product: Product) {
    setCartItems((state) => {
      if (state[product.id]) {
        return state;
      }

      return {
        ...state,
        [product.id]: {
          product,
          quantity: 1,
        },
      };
    });
  }

  function changeQty(productId: string, increase: boolean) {
    setCartItems((state) => {
      const item = state[productId];
      if (!item) return state;

      const newQuantity = increase ? item.quantity + 1 : item.quantity - 1;

      if (newQuantity < 1) {
        const { [productId]: _, ...rest } = state;
        return rest;
      }

      return {
        ...state,
        [productId]: {
          ...item,
          quantity: newQuantity,
        },
      };
    });
  }

  const total = useMemo(() => {
    return Object.values(cartItems).reduce((sum, item) => {
      const price = parseFloat(item.product.price) || 0;
      return sum + price * item.quantity;
    }, 0);
  }, [cartItems]);

  return (
    <CartContext.Provider
      value={{ items: cartItems, addToCart, changeQty, total }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
