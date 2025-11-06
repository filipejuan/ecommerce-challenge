import { api, baseUrl } from "@/data/api";
import { Product } from "@/data/types/product";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";

type SearchParams = {
  searchParams: Promise<{ query: string }>;
};

async function searchProducts(query: string): Promise<Product[]> {
  const response = await api(`/product?search=${query}`, {
    next: {
      revalidate: 60 * 60,
    },
  });

  if (!response.ok) {
    console.error("Erro ao buscar produtos:", response.status);
    return [];
  }

  const productList = await response.json();

  return productList.products;
}

export default async function Search({ searchParams }: SearchParams) {
  const { query } = await searchParams;
  if (!query) redirect("/");

  const products = await searchProducts(query);

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm">
        Resultados para: <span className="font-semibold">{query}</span>
      </p>

      <div className="grid grid-cols-3 gap-6">
        {products.map((product) => {
          return (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="group relative rounded-lg bg-zinc-900 overflow-hidden flex justify-center items-center"
            >
              <Image
                src={`${baseUrl}${product.image}`}
                className="group-hover:scale-105 transition-transform duration-500"
                width={480}
                height={480}
                quality={100}
                alt=""
              />

              <div className="absolute bottom-10 right-10 h-12 flex items-center gap-2 max-w-[280px] rounded-full border-2 border-zinc-500 bg-black/60 p-1 pl-5">
                <span className="text-sm truncate">{product.name}</span>
                <span className="flex h-full items-center justify-center rounded-full bg-violet-500 px-4 font-semibold">
                  {parseFloat(product.price).toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
