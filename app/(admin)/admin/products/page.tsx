"use client";

import { FormEvent, useEffect, useState } from "react";

import { formatPrice } from "@/config/cart";
import { Product } from "@/config/products";

type ProductFormState = Omit<Product, "id">;

const emptyForm: ProductFormState = {
  name: "",
  category: "Clothing",
  price: 0,
  oldPrice: 0,
  rating: "4.8",
  image:
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80",
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState<ProductFormState>(emptyForm);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  async function loadProducts() {
    setError("");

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

  useEffect(() => {
    loadProducts();
  }, []);

  const updateField = (
    field: keyof ProductFormState,
    value: string | number,
  ) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingProductId(null);
  };

  const handleEdit = (product: Product) => {
    setEditingProductId(product.id);
    setForm({
      name: product.name,
      category: product.category,
      price: product.price,
      oldPrice: product.oldPrice,
      rating: product.rating,
      image: product.image,
    });
    setMessage("");
    setError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch(
        editingProductId ? `/api/products/${editingProductId}` : "/api/products",
        {
          method: editingProductId ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Could not save product.");
      }

      setMessage(editingProductId ? "Product updated." : "Product created.");
      resetForm();
      await loadProducts();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Could not save product.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (product: Product) => {
    const confirmed = window.confirm(`Delete ${product.name}?`);

    if (!confirmed) {
      return;
    }

    setMessage("");
    setError("");

    try {
      const response = await fetch(`/api/products/${product.id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Could not delete product.");
      }

      setMessage("Product deleted.");
      await loadProducts();
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Could not delete product.",
      );
    }
  };

  return (
    <section className="space-y-8">
      <div className="rounded-[2rem] border border-separator bg-surface p-8 shadow-surface">
        <p className="w-fit rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
          Welcome Back
        </p>
        <h2 className="mt-5 text-4xl font-bold tracking-tight">
          Product management
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Create, update, and delete ecommerce products stored in your XAMPP
          MySQL `nextlms` database.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <form
          className="h-fit space-y-4 rounded-[1.5rem] border border-separator bg-surface p-6 shadow-surface"
          onSubmit={handleSubmit}
        >
          <h3 className="text-2xl font-bold">
            {editingProductId ? "Edit product" : "Add product"}
          </h3>

          <label className="block space-y-2">
            <span className="text-sm font-semibold">Product name</span>
            <input
              className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
              required
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-semibold">Category</span>
            <input
              className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
              required
              value={form.category}
              onChange={(event) => updateField("category", event.target.value)}
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block space-y-2">
              <span className="text-sm font-semibold">Price</span>
              <input
                className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
                min="0"
                required
                type="number"
                value={form.price}
                onChange={(event) =>
                  updateField("price", Number(event.target.value))
                }
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-semibold">Old price</span>
              <input
                className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
                min="0"
                type="number"
                value={form.oldPrice}
                onChange={(event) =>
                  updateField("oldPrice", Number(event.target.value))
                }
              />
            </label>
          </div>

          <label className="block space-y-2">
            <span className="text-sm font-semibold">Rating</span>
            <input
              className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
              value={form.rating}
              onChange={(event) => updateField("rating", event.target.value)}
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-semibold">Image URL</span>
            <input
              className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
              required
              type="url"
              value={form.image}
              onChange={(event) => updateField("image", event.target.value)}
            />
          </label>

          {form.image && (
            <div
              className="h-44 rounded-2xl bg-cover bg-center"
              style={{ backgroundImage: `url('${form.image}')` }}
            />
          )}

          {message && (
            <p className="rounded-xl bg-success/15 p-3 text-sm font-semibold text-success">
              {message}
            </p>
          )}
          {error && (
            <p className="rounded-xl bg-danger/10 p-3 text-sm font-semibold text-danger">
              {error}
            </p>
          )}

          <div className="flex gap-3">
            <button
              className="button button--primary button--lg flex-1 rounded-full"
              disabled={isSaving}
              type="submit"
            >
              {isSaving
                ? "Saving..."
                : editingProductId
                  ? "Update product"
                  : "Create product"}
            </button>
            {editingProductId && (
              <button
                className="button button--tertiary button--lg rounded-full"
                type="button"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <div className="rounded-[1.5rem] border border-separator bg-surface p-6 shadow-surface">
          <div className="flex items-center justify-between gap-4">
            <h3 className="text-2xl font-bold">Products</h3>
            <button className="font-semibold text-accent" onClick={loadProducts}>
              Refresh
            </button>
          </div>

          {isLoading ? (
            <p className="mt-6 text-muted">Loading products from MySQL...</p>
          ) : (
            <div className="mt-6 space-y-4">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="grid gap-4 rounded-2xl bg-background p-4 md:grid-cols-[120px_1fr_auto]"
                >
                  <div
                    className="h-28 rounded-xl bg-cover bg-center"
                    style={{ backgroundImage: `url('${product.image}')` }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-accent">
                      {product.category}
                    </p>
                    <h4 className="mt-1 text-lg font-bold">{product.name}</h4>
                    <p className="mt-2 text-sm text-muted">
                      {formatPrice(product.price)}{" "}
                      <span className="line-through">
                        {formatPrice(product.oldPrice)}
                      </span>{" "}
                      · Rating {product.rating}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 md:flex-col">
                    <button
                      className="rounded-full border border-separator px-4 py-2 text-sm font-semibold transition hover:border-accent hover:text-accent"
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </button>
                    <button
                      className="rounded-full bg-danger px-4 py-2 text-sm font-semibold text-white"
                      onClick={() => handleDelete(product)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
