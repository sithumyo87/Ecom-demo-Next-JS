"use client";

import { useEffect, useMemo, useState } from "react";

import { addProductToCart, formatPrice } from "@/config/cart";
import { Product } from "@/config/products";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const featuredProduct = products[0];
  const categories = useMemo(
    () =>
      Array.from(new Set(products.map((product) => product.category))).slice(
        0,
        4,
      ),
    [products],
  );

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch("/api/products");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error ?? "Could not load products.");
        }

        setProducts(data.products);
      } catch (error) {
        setError(
          error instanceof Error
            ? error.message
            : "Could not load products from MySQL.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);

  const handleAddToCart = (product: Product) => {
    addProductToCart(product);
    setAddedProductId(product.id);
    window.setTimeout(() => setAddedProductId(null), 1600);
  };

  return (
    <section className="flex flex-col gap-16 pb-16 pt-8">
      <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col gap-7">
          <div className="w-fit rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
            Products
          </div>

          <div className="space-y-5">
            <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-foreground md:text-7xl">
              Shop fresh products managed from your dashboard.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted md:text-xl">
              Your home page now shows products
              database, so admin CRUD changes update the storefront.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              className="button button--primary button--lg rounded-full px-8"
              href="/shop"
            >
              Shop collection
            </a>
            <a
              className="button button--tertiary button--lg rounded-full px-8"
              href="/admin/products"
            >
              Manage products
            </a>
          </div>

          <div className="grid max-w-xl grid-cols-3 gap-4 pt-3">
            <div>
              <p className="text-2xl font-bold">{products.length}</p>
              <p className="text-sm text-muted">Live products</p>
            </div>
            <div>
              <p className="text-2xl font-bold">4.8/5</p>
              <p className="text-sm text-muted">Average rating</p>
            </div>
            <div>
              <p className="text-2xl font-bold">2 day</p>
              <p className="text-sm text-muted">Fast shipping</p>
            </div>
          </div>
        </div>

        <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] border border-separator bg-surface p-6 shadow-surface">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.35),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(236,72,153,0.25),_transparent_35%)]" />
          <div className="relative flex h-full flex-col justify-between gap-6">
            <div className="ml-auto w-fit rounded-full bg-background/80 px-4 py-2 text-sm font-semibold backdrop-blur">
              Free shipping over $75
            </div>

            <div
              className="mx-auto h-72 w-72 rounded-full bg-cover bg-center p-6 shadow-2xl"
              style={{
                backgroundImage: featuredProduct
                  ? `url('${featuredProduct.image}')`
                  : "linear-gradient(135deg, #22d3ee, #2563eb, #9333ea)",
              }}
            />

            <div className="rounded-3xl border border-white/10 bg-background/85 p-5 backdrop-blur">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-muted">Featured product</p>
                  <h2 className="text-2xl font-bold">
                    {featuredProduct?.name ?? "Loading product..."}
                  </h2>
                </div>
                <p className="rounded-full bg-success/15 px-3 py-1 text-sm font-semibold text-success">
                  {featuredProduct ? formatPrice(featuredProduct.price) : "$0"}
                </p>
              </div>
              {featuredProduct && (
                <button
                  className="button button--primary button--md mt-4 w-full rounded-full"
                  onClick={() => handleAddToCart(featuredProduct)}
                >
                  {addedProductId === featuredProduct.id
                    ? "Added ✓"
                    : "Add featured to cart"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-danger/30 bg-danger/10 p-4 font-semibold text-danger">
          {error}
        </div>
      )}

      <div
        className="grid gap-4 rounded-[2rem] border border-separator bg-surface p-4 md:grid-cols-4"
        id="categories"
      >
        {(categories.length > 0
          ? categories
          : ["Clothing", "Bags", "Shoes", "Home"]
        ).map((category) => (
          <a
            key={category}
            className="rounded-3xl bg-background p-6 transition hover:-translate-y-1 hover:bg-accent/10"
            href="/shop"
          >
            <p className="text-sm uppercase tracking-[0.2em] text-muted">
              Category
            </p>
            <h3 className="mt-2 text-xl font-semibold">{category}</h3>
          </a>
        ))}
      </div>

      <div className="space-y-8" id="featured-products">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-semibold text-accent">Best sellers</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">
              Live products
            </h2>
          </div>
          <a className="font-semibold text-accent" href="/shop">
            View all products
          </a>
        </div>

        {isLoading ? (
          <div className="rounded-2xl border border-separator bg-surface p-8 text-center text-muted">
            Loading products...
          </div>  
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {products.slice(0, 3).map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-[1.75rem] border border-separator bg-surface shadow-surface transition hover:-translate-y-1"
              >
                <div
                  className="relative h-72 bg-cover bg-center transition duration-300 group-hover:scale-105"
                  style={{ backgroundImage: `url('${product.image}')` }}
                >
                  <span className="absolute left-5 top-5 rounded-full bg-black/45 px-3 py-1 text-sm font-semibold text-white backdrop-blur">
                    {product.category}
                  </span>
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
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold">{product.name}</h3>
                      <p className="mt-1 text-sm text-muted">
                        Rating {product.rating} · Premium materials
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{formatPrice(product.price)}</p>
                      <p className="text-sm text-muted line-through">
                        {formatPrice(product.oldPrice)}
                      </p>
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
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] bg-accent p-8 text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.2em]">
            Admin powered
          </p>
          <h2 className="mt-4 text-3xl font-bold">Update products anytime</h2>
          <p className="mt-3 max-w-lg text-white/80">
            Add or edit products in `/admin/products`, then refresh the
            storefront to see the latest MySQL data.
          </p>
        </div>
        <div className="rounded-[2rem] border border-separator bg-surface p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">
            Why shop with us
          </p>
          <h2 className="mt-4 text-3xl font-bold">Easy returns, real support</h2>
          <p className="mt-3 max-w-lg text-muted">
            Every order includes tracked shipping, secure checkout, and a 30 day
            return window.
          </p>
        </div>
      </div>
    </section>
  );
}
