import { Product } from "@/config/products";

export type CartItem = Product & {
  quantity: number;
};

const CART_STORAGE_KEY = "luxe-cart-items";
export const CART_UPDATED_EVENT = "luxe-cart-updated";

export function formatPrice(price: number) {
  return `$${price.toFixed(0)}`;
}

export function readCart() {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const storedCart = window.localStorage.getItem(CART_STORAGE_KEY);

    return storedCart ? (JSON.parse(storedCart) as CartItem[]) : [];
  } catch {
    return [];
  }
}

export function saveCart(cart: CartItem[]) {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  window.dispatchEvent(new CustomEvent(CART_UPDATED_EVENT));
}

export function addProductToCart(product: Product) {
  const currentCart = readCart();
  const existingItem = currentCart.find((item) => item.id === product.id);
  const nextCart = existingItem
    ? currentCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      )
    : [...currentCart, { ...product, quantity: 1 }];

  saveCart(nextCart);

  return nextCart;
}

export function updateCartItemQuantity(productId: string, quantity: number) {
  const nextCart = readCart()
    .map((item) => (item.id === productId ? { ...item, quantity } : item))
    .filter((item) => item.quantity > 0);

  saveCart(nextCart);

  return nextCart;
}

export function removeCartItem(productId: string) {
  const nextCart = readCart().filter((item) => item.id !== productId);

  saveCart(nextCart);

  return nextCart;
}
