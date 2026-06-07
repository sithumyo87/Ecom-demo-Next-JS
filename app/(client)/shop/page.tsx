import { Product } from "@/config/products";
import { prisma } from "@/lib/prisma";

import { ShopProducts } from "./shop-products";
import { getProducts } from "@/lib/products";

const filters = ["All", "Clothing", "Bags", "Shoes", "Home", "Sale"];

export const dynamic = "force-dynamic";

async function getShopProducts() {
  // const products = await prisma.product.findMany({
  //   orderBy: {
  //     id: "desc",
  //   },
  //   select: {
  //     id: true,
  //     name: true,
  //     category: true,
  //     price: true,
  //     oldPrice: true,
  //     rating: true,
  //     image: true,
  //   },
  // });

  // return products.map<Product>((product) => ({
  //   id: String(product.id),
  //   name: product.name,
  //   category: product.category,
  //   price: Number(product.price),
  //   oldPrice: Number(product.oldPrice),
  //   rating: product.rating,
  //   image: product.image,
  // }));
  const products = await getProducts();
  return products;
}

export default async function ShopPage() {
  let products: Product[] = [];
  let error = "";

  try {
    products = await getShopProducts();
  } catch {
    error =
      "Could not load products from MySQL. Check that your database and migrations are up to date.";
  }

  return (
    <section className="flex flex-col gap-10 pb-16 pt-8">
      <div className="overflow-hidden rounded-[2rem] border border-separator bg-surface shadow-surface">
        <div className="grid gap-8 p-8 md:grid-cols-[1fr_0.8fr] md:p-10">
          <div className="flex flex-col justify-center gap-5">
            <p className="w-fit rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
              Fresh styles added weekly
            </p>
            <h1 className="max-w-2xl text-4xl font-bold tracking-tight md:text-6xl">
              Shop quality picks for your closet and home.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-muted">
              Browse our latest ecommerce collection with real product photos,
              simple pricing, and quick add-to-cart actions.
            </p>
          </div>

          <div
            className="min-h-80 rounded-[1.5rem] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80')",
            }}
          />
        </div>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-[1.5rem] border border-separator bg-surface p-4 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              className="rounded-full border border-separator px-4 py-2 text-sm font-semibold transition hover:border-accent hover:text-accent"
            >
              {filter}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-3 text-sm text-muted">
          Sort by
          <select className="rounded-full border border-separator bg-background px-4 py-2 text-foreground">
            <option>Featured</option>
            <option>Newest</option>
            <option>Price low to high</option>
            <option>Price high to low</option>
          </select>
        </label>
      </div>

      {error && (
        <div className="rounded-2xl border border-danger/30 bg-danger/10 p-4 font-semibold text-danger">
          {error}
        </div>
      )}

      {!error && <ShopProducts products={products} />}
    </section>
  );
}
