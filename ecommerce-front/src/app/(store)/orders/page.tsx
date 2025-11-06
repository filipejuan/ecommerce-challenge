"use client";

import { useOrder } from "@/context/order-context";
import { useEffect } from "react";

export default function Orders() {
  const { orders, getOrders } = useOrder();

  useEffect(() => {
    getOrders();
  }, [getOrders]);

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm">{orders.length} pedidos realizados</p>

      {orders.map((item) => {
        return (
          <div
            key={item.id}
            className="group rounded-lg bg-zinc-900 overflow-hidden flex p-5 items-center justify-between w-150 h-50"
          >
            <div className="flex flex-col gap-5">
              <div className="h-10 flex items-center justify-center max-w-[280px] rounded-full border-2 border-zinc-500 bg-black/60 px-5">
                <span className="text-sm truncate">
                  Produtos Comprados: {item.OrderItem.length}
                </span>
              </div>

              <div className="h-10 flex items-center justify-between max-w-[280px] rounded-full border-2 border-zinc-500 bg-black/60">
                <span className="text-sm truncate pl-3">Total: </span>
                <span className="flex h-9 items-center rounded-full bg-violet-500 px-2 font-semibold">
                  {parseFloat(item.total).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <div className="h-10 flex items-center justify-center max-w-[280px] rounded-full border-2 border-zinc-500 bg-black/60 px-5">
                <span className="text-sm truncate">
                  Comprado em:{" "}
                  {new Intl.DateTimeFormat("pt-BR").format(
                    new Date(item.createdAt)
                  )}
                </span>
              </div>

              <div className="h-10 flex items-center justify-center max-w-[280px] rounded-full border-2 border-zinc-500 bg-black/60 px-5">
                <span className="text-sm truncate">Status: {item.status}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
