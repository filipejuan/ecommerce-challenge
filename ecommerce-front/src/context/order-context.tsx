"use client";

import { api } from "@/data/api";
import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { CartState } from "@/context/cart-context";
import { useAuth } from "@/context/auth-context";

type OrderItem = {
  quantity: number;
  productId: string;
};

type Order = {
  id: string;
  total: string;
  status: string;
  createdAt: string;
  OrderItem: OrderItem[];
};

interface OrderContextType {
  orders: Order[];
  getOrders: () => void;
  createOrder: (data: CartState) => void;
}

const OrderContext = createContext({} as OrderContextType);

export function OrderProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { token } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  const getOrders = useCallback(async () => {
    if (!token) return;

    try {
      const response = await api("/order", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Erro ao buscar pedidos");
      }

      const orderData = await response.json();
      const currentOrders: Order[] = orderData.orders;
      setOrders(currentOrders);
    } catch (error) {
      console.error(error);
    }
  }, [token, setOrders]);

  async function createOrder(data: CartState) {
    const body = Object.values(data).map((item) => {
      return { productId: item.product.id, quantity: item.quantity };
    });

    const response = await api("/order", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      throw new Error("Erro ao criar pedido");
    }

    router.push("/orders");
  }

  return (
    <OrderContext.Provider value={{ orders, getOrders, createOrder }}>
      {children}
    </OrderContext.Provider>
  );
}

export const useOrder = () => useContext(OrderContext);
