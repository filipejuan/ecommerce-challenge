import { ImageResponse } from "next/og";
import colors from "tailwindcss/colors";

import { api, baseUrl } from "@/data/api";
import { Product } from "@/data/types/product";

export const runtime = "edge";

export const alt = "";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

async function getProduct(id: string): Promise<Product> {
  const response = await api(`/product/${id}`, {
    next: {
      revalidate: 60 * 60,
    },
  });

  const product = await response.json();

  return product;
}

export default async function OgImage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id);

  const productImageURL = `${baseUrl}${product.image}`;

  return new ImageResponse(
    (
      <div
        style={{
          background: colors.zinc[950],
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <img src={productImageURL} alt="" style={{ width: "100%" }} />
      </div>
    ),
    {
      ...size,
    }
  );
}
