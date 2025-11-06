"use client";

import { ChangeQtyCart } from "@/components/change-qty-cart";
import { useAuth } from "@/context/auth-context";
import { useCart } from "@/context/cart-context";
import { useOrder } from "@/context/order-context";
import { baseUrl } from "@/data/api";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Cart() {
  const { createOrder } = useOrder();
  const { user } = useAuth();
  const { items, total } = useCart();
  const router = useRouter();

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-sm">{Object.keys(items).length} itens no carrinho</p>

      {Object.values(items).map((item) => {
        return (
          <div
            key={item.product.id}
            className="group rounded-lg bg-zinc-900 overflow-hidden flex justify-around items-center w-150"
          >
            <Link key={item.product.id} href={`/product/${item.product.id}`}>
              <Image
                src={`${baseUrl}${item.product.image}`}
                className="group-hover:scale-105 transition-transform duration-500"
                width={210}
                height={210}
                quality={80}
                alt=""
              />
            </Link>

            <div className="flex flex-col gap-5">
              <div className="h-12 flex items-center justify-around gap-2 max-w-[380px] rounded-full border-2 border-zinc-500 bg-black/60 p-1 pl-5">
                <span className="text-sm truncate">Quantidade:</span>

                <ChangeQtyCart productId={item.product.id} />
              </div>

              <div className="h-12 flex items-center gap-2 max-w-[380px] rounded-full border-2 border-zinc-500 bg-black/60 p-1 pl-5">
                <span className="text-sm truncate">{item.product.name}</span>
                <span className="flex h-full items-center justify-center rounded-full bg-violet-500 px-4 font-semibold">
                  {(
                    parseFloat(item.product.price) * item.quantity
                  ).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </span>
              </div>
            </div>
          </div>
        );
      })}

      {Object.keys(items).length > 1 && (
        <div className="group rounded-lg bg-zinc-900 overflow-hidden flex justify-around items-center w-150 h-20">
          <span className="text-sl font-bold truncate">Total: </span>
          <span className="flex h-12 items-center justify-center rounded-full bg-violet-500 px-4 font-semibold">
            {total.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </span>
        </div>
      )}

      {Object.keys(items).length > 0 && (
        <button
          type="button"
          onClick={() => (user ? createOrder(items) : router.push("/login"))}
          className="mt-8 flex h-12 px-10 items-center justify-center rounded-full bg-emerald-600 font-semibold text-white hover:bg-emerald-500 cursor-pointer"
        >
          Finalizar Compra
        </button>
      )}
    </div>
  );
}
