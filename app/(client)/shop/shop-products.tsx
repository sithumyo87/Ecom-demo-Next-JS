"use client";

import { useState } from "react";

import { addProductToCart, formatPrice } from "@/config/cart";
import { Product } from "@/config/products";

type ShopProductsProps = {
  products: Product[];
};

export function ShopProducts({ products }: ShopProductsProps) {
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const addedProduct = products.find((product) => product.id === addedProductId);

  const handleAddToCart = (product: Product) => {
    addProductToCart(product);
    setAddedProductId(product.id);
    window.setTimeout(() => setAddedProductId(null), 1800);
  };

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-separator bg-surface p-8 text-center text-muted">
        No products found.
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <article
            key={product.id}
            className="group overflow-hidden rounded-[1.5rem] border border-separator bg-surface shadow-surface transition duration-300 hover:-translate-y-1"
          >
            <div
              className="relative h-72 bg-cover bg-center transition duration-300 group-hover:scale-105"
              style={{ backgroundImage: `url('${product.image}')` }}
            >
              <div className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold backdrop-blur">
                {product.category}
              </div>
              <div className="absolute right-4 top-4 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                ★ {product.rating}
              </div>
              {addedProductId === product.id && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/35 backdrop-blur-[2px]">
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-accent text-3xl font-bold text-white shadow-2xl">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-accent/70" />
                    <span className="relative">✓</span>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4 p-5">
              <div>
                <h2 className="text-lg font-semibold">{product.name}</h2>
                <div className="mt-2 flex items-center gap-2">
                  <span className="font-bold">{formatPrice(product.price)}</span>
                  <span className="text-sm text-muted line-through">
                    {formatPrice(product.oldPrice)}
                  </span>
                </div>
              </div>

              <button
                className={`button button--primary button--md w-full rounded-full transition duration-300 ${
                  addedProductId === product.id ? "scale-95 bg-success" : ""
                }`}
                onClick={() => handleAddToCart(product)}
              >
                {addedProductId === product.id ? "Added ✓" : "Add to cart"}
              </button>
            </div>
          </article>
        ))}
      </div>

      {addedProduct && (
        <div className="fixed bottom-6 right-6 z-50 w-[calc(100%-3rem)] max-w-sm animate-bounce rounded-2xl border border-separator bg-background/95 p-4 shadow-2xl backdrop-blur">
          <div className="flex items-center gap-3">
            <div
              className="h-14 w-14 rounded-xl bg-cover bg-center"
              style={{ backgroundImage: `url('${addedProduct.image}')` }}
            />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">Added to cart</p>
              <p className="truncate text-sm text-muted">{addedProduct.name}</p>
            </div>
            <a
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white"
              href="/cart"
            >
              View
            </a>
          </div>
        </div>
      )}
    </>
  );
}
