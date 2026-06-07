"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

import { CartItem, formatPrice, readCart, saveCart } from "@/config/cart";

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    saveCart([]);
    setCartItems([]);
    setIsOrderPlaced(true);
  };

  if (isOrderPlaced) {
    return (
      <section className="flex flex-col gap-8 pb-16 pt-8">
        <div className="rounded-[2rem] border border-separator bg-surface p-10 text-center shadow-surface">
          <p className="mx-auto w-fit rounded-full bg-success/15 px-4 py-2 text-sm font-semibold text-success">
            Order placed
          </p>
          <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-6xl">
            Thanks for your order.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            This is a demo checkout, so no payment was charged. Your cart has
            been cleared and you can continue shopping.
          </p>
          <a className="button button--primary button--lg mt-8 rounded-full" href="/shop">
            Back to shop
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-10 pb-16 pt-8">
      <div className="rounded-[2rem] border border-separator bg-surface p-8 shadow-surface md:p-10">
        <p className="w-fit rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
          Secure checkout
        </p>
        <div className="mt-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Checkout
            </h1>
            <p className="mt-3 max-w-xl text-lg leading-8 text-muted">
              Add your contact, shipping, and demo payment details to complete
              your order.
            </p>
          </div>
          <a className="button button--tertiary button--lg rounded-full" href="/cart">
            Back to cart
          </a>
        </div>
      </div>

      {cartItems.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-separator bg-surface p-10 text-center">
          <h2 className="text-2xl font-bold">Your cart is empty</h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Add products before starting checkout.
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
          <form
            className="space-y-6 rounded-[1.5rem] border border-separator bg-surface p-6 shadow-surface"
            onSubmit={handleSubmit}
          >
            <div>
              <h2 className="text-2xl font-bold">Contact information</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <label className="block space-y-2">
                  <span className="text-sm font-semibold">Full name</span>
                  <input
                    className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
                    required
                    placeholder="Mg Mg"
                  />
                </label>
                <label className="block space-y-2">
                  <span className="text-sm font-semibold">Email</span>
                  <input
                    className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
                    required
                    placeholder="you@example.com"
                    type="email"
                  />
                </label>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold">Shipping address</h2>
              <div className="mt-4 grid gap-4">
                <label className="block space-y-2">
                  <span className="text-sm font-semibold">Address</span>
                  <input
                    className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
                    required
                    placeholder="Street address"
                  />
                </label>
                <div className="grid gap-4 md:grid-cols-3">
                  <label className="block space-y-2">
                    <span className="text-sm font-semibold">City</span>
                    <input
                      className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
                      required
                      placeholder="Yangon"
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className="text-sm font-semibold">State</span>
                    <input
                      className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
                      required
                      placeholder="Yangon"
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className="text-sm font-semibold">Postal code</span>
                    <input
                      className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
                      required
                      placeholder="11181"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold">Payment</h2>
              <div className="mt-4 rounded-2xl border border-separator bg-background p-4 text-sm text-muted">
                Demo checkout only. Use any values here; no real payment will be
                charged.
              </div>
              <div className="mt-4 grid gap-4">
                <label className="block space-y-2">
                  <span className="text-sm font-semibold">Card number</span>
                  <input
                    className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
                    inputMode="numeric"
                    required
                    placeholder="4242 4242 4242 4242"
                  />
                </label>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block space-y-2">
                    <span className="text-sm font-semibold">Expiry</span>
                    <input
                      className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
                      required
                      placeholder="12/30"
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className="text-sm font-semibold">CVC</span>
                    <input
                      className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
                      inputMode="numeric"
                      required
                      placeholder="123"
                    />
                  </label>
                </div>
              </div>
            </div>

            <button className="button button--primary button--lg w-full rounded-full">
              Place demo order
            </button>
          </form>

          <aside className="h-fit rounded-[1.5rem] border border-separator bg-surface p-6 shadow-surface">
            <h2 className="text-2xl font-bold">Order summary</h2>
            <div className="mt-6 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <div
                    className="h-16 w-16 rounded-xl bg-cover bg-center"
                    style={{ backgroundImage: `url('${item.image}')` }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{item.name}</p>
                    <p className="text-sm text-muted">Qty {item.quantity}</p>
                  </div>
                  <p className="font-semibold">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4 border-t border-separator pt-6 text-sm">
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
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}
