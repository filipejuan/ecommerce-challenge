"use client";

import { useCart } from "@/context/cart-context";
import { Product } from "@/data/types/product";

export interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addToCart } = useCart();

  function handleAddProductToCart() {
    addToCart(product);
  }

  return (
    <button
      type="button"
      onClick={handleAddProductToCart}
      className="mt-8 flex h-12 items-center justify-center rounded-full bg-emerald-600 font-semibold text-white hover:bg-emerald-500 cursor-pointer"
    >
      Adicionar ao carrinho
    </button>
  );
}
