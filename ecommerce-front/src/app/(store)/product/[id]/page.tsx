import Image from "next/image";
import { Product } from "@/data/types/product";
import { api, baseUrl } from "@/data/api";
import { AddToCartButton } from "@/components/add-to-cart-button";

type ProductProps = {
  params: Promise<{ id: string }>;
};

async function getProduct(id: string): Promise<Product> {
  const response = await api(`/product/${id}`, {
    next: {
      revalidate: 60 * 60,
    },
  });

  const product = await response.json();

  return product;
}

export async function generateStaticParams() {
  const response = await api("/featured-products");

  const productList = await response.json();
  const products: Product[] = productList.products;

  return products.map((product) => {
    return { id: product.id };
  });
}

export default async function ProductPage({ params }: ProductProps) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <div className="relative grid max-h-[860px] grid-cols-3">
      <div className="col-span-2 overflow-hidden">
        <Image
          src={`${baseUrl}${product.image}`}
          alt=""
          width={1000}
          height={1000}
          quality={100}
        />
      </div>

      <div className="flex flex-col justify-center px-12">
        <h1 className="text-3xl font-bold leading-tight">{product.name}</h1>

        <p className="mt-2 leading-relaxed text-zinc-400">
          {product.description}
        </p>

        <div className="mt-8 flex items-center gap-3">
          <span className="inline-block rounded-full bg-violet-500 px-5 py-2.5 font-semibold">
            {parseFloat(product.price).toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </span>
          <span className="text-sm text-zinc-400">
            Em 12x s/ juros de{" "}
            {(parseFloat(product.price) / 12).toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </span>
        </div>

        <AddToCartButton product={product} />
      </div>
    </div>
  );
}
