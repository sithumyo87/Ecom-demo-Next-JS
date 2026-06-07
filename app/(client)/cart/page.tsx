"use client";

import { useEffect, useMemo, useState } from "react";

import {
  CartItem,
  formatPrice,
  readCart,
  removeCartItem,
  updateCartItemQuantity,
} from "@/config/cart";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setCartItems(readCart());
  }, []);

  const subtotal = useMemo(
    () =>
      cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems],
  );
  const shipping = subtotal > 75 || subtotal === 0 ? 0 : 8;
  const discount = subtotal >= 150 ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + shipping - discount;

  const handleQuantityChange = (productId: string, quantity: number) => {
    setCartItems(updateCartItemQuantity(productId, quantity));
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(removeCartItem(productId));
  };

  return (
    <section className="flex flex-col gap-10 pb-16 pt-8">
      <div className="rounded-[2rem] border border-separator bg-surface p-8 shadow-surface md:p-10">
        <p className="w-fit rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
          Your shopping bag
        </p>
        <div className="mt-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Cart
            </h1>
            <p className="mt-3 max-w-xl text-lg leading-8 text-muted">
              Review your selected products, update quantities, and check your
              total before checkout.
            </p>
          </div>
          <a className="button button--tertiary button--lg rounded-full" href="/shop">
            Continue shopping
          </a>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-separator bg-surface p-10 text-center">
          <h2 className="text-2xl font-bold">Your cart is empty</h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Add products from the shop and they will appear here.
          </p>
          <a
            className="button button--primary button--lg mt-6 rounded-full"
            href="/shop"
          >
            Go to shop
          </a>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <article
                key={item.id}
                className="grid gap-4 rounded-[1.5rem] border border-separator bg-surface p-4 shadow-surface sm:grid-cols-[140px_1fr]"
              >
                <div
                  aria-label={item.name}
                  className="min-h-40 rounded-[1.25rem] bg-cover bg-center"
                  role="img"
                  style={{ backgroundImage: `url('${item.image}')` }}
                />

                <div className="flex flex-col justify-between gap-5">
                  <div className="flex flex-col justify-between gap-3 md:flex-row">
                    <div>
                      <p className="text-sm font-semibold text-accent">
                        {item.category}
                      </p>
                      <h2 className="mt-1 text-xl font-bold">{item.name}</h2>
                      <p className="mt-2 text-sm text-muted">
                        Ships in 2 business days with easy 30 day returns.
                      </p>
                    </div>
                    <p className="text-xl font-bold">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center rounded-full border border-separator">
                      <button
                        aria-label={`Decrease ${item.name} quantity`}
                        className="px-4 py-2 text-lg"
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity - 1)
                        }
                      >
                        -
                      </button>
                      <span className="min-w-10 text-center font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        aria-label={`Increase ${item.name} quantity`}
                        className="px-4 py-2 text-lg"
                        onClick={() =>
                          handleQuantityChange(item.id, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="font-semibold text-danger"
                      onClick={() => handleRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-[1.5rem] border border-separator bg-surface p-6 shadow-surface">
            <h2 className="text-2xl font-bold">Order summary</h2>
            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Shipping</span>
                <span className="font-semibold">
                  {shipping === 0 ? "Free" : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Bundle discount</span>
                <span className="font-semibold text-success">
                  -{formatPrice(discount)}
                </span>
              </div>
            </div>

            <div className="mt-6 border-t border-separator pt-6">
              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <a
                className="button button--primary button--lg mt-6 w-full rounded-full"
                href="/checkout"
              >
                Checkout
              </a>
              <p className="mt-4 text-center text-xs text-muted">
                Demo checkout screen. Payment can be added next.
              </p>
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
