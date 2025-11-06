"use client";

import { useCart } from "@/context/cart-context";

type Props = {
  productId: string;
};

export function ChangeQtyCart({ productId }: Props) {
  const { changeQty, items } = useCart();

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => changeQty(productId, false)}
        className="flex justify-center h-7 w-7 rounded-full bg-red-600 font-semibold text-white hover:bg-red-500 cursor-pointer"
      >
        -
      </button>

      <span className="text-sm truncate">{items[productId]?.quantity}</span>

      <button
        type="button"
        onClick={() => changeQty(productId, true)}
        className="flex justify-center h-7 w-7 rounded-full bg-emerald-600 font-semibold text-white hover:bg-emerald-500 cursor-pointer"
      >
        +
      </button>
    </div>
  );
}
