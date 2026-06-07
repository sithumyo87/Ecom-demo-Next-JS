"use client";

import { useEffect, useState } from "react";
import { Kbd, Link, TextField, InputGroup } from "@heroui/react";
import NextLink from "next/link";
import clsx from "clsx";
import { signOut, useSession } from "next-auth/react";

import { CART_UPDATED_EVENT, readCart } from "@/config/cart";
import { siteConfig } from "@/config/site";
import { ThemeSwitch } from "@/components/theme-switch";
import {
  GithubIcon,
  SearchIcon,
  Logo,
  CartIcon,
} from "@/components/icons";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";
  const userRole = (session?.user as { role?: "admin" | "client" } | undefined)
    ?.role;

  useEffect(() => {
    const updateCartCount = () => {
      setCartCount(
        readCart().reduce((total, item) => total + item.quantity, 0),
      );
    };

    updateCartCount();
    window.addEventListener(CART_UPDATED_EVENT, updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener(CART_UPDATED_EVENT, updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  const searchInput = (
    <TextField aria-label="Search" type="search">
      <InputGroup>
        <InputGroup.Prefix>
          <SearchIcon className="text-base text-muted pointer-events-none flex-shrink-0" />
        </InputGroup.Prefix>
        <InputGroup.Input className="text-sm" placeholder="Search..." />
        <InputGroup.Suffix>
          <Kbd className="hidden lg:inline-flex">
            <Kbd.Abbr keyValue="command" />
            <Kbd.Content>K</Kbd.Content>
          </Kbd>
        </InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );

  const cartLink = (
    <NextLink
      aria-label={`Cart with ${cartCount} items`}
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-separator bg-surface text-foreground transition hover:border-accent hover:text-accent"
      href="/cart"
    >
      <CartIcon size={22} />
      {cartCount > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 animate-bounce items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-white">
          {cartCount}
        </span>
      )}
    </NextLink>
  );

  const authLinks = isAuthenticated ? (
    <div className="flex items-center gap-2">
      <NextLink
        className="hidden rounded-full border border-separator px-4 py-2 text-sm font-semibold text-muted transition hover:border-accent hover:text-accent md:block"
        href={userRole === "admin" ? "/admin/dashboard" : "/shop"}
      >
        {userRole === "admin" ? "Dashboard" : session?.user?.name ?? "Account"}
      </NextLink>
      <button
        className="rounded-full bg-danger px-4 py-2 text-sm font-semibold text-white"
        onClick={() => signOut({ callbackUrl: "/" })}
      >
        Sign out
      </button>
    </div>
  ) : (
    <div className="flex items-center gap-2">
      <NextLink
        className="rounded-full border border-separator px-4 py-2 text-sm font-semibold text-muted transition hover:border-accent hover:text-accent"
        href="/login"
      >
        Login
      </NextLink>
      <NextLink
        className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white"
        href="/register"
      >
        Register
      </NextLink>
    </div>
  );

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
      <header className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-4">
          <NextLink className="flex items-center gap-1" href="/">
            <Logo />
            <p className="font-bold text-inherit">Gadget Online</p>
          </NextLink>
          <ul className="hidden lg:flex gap-4 ml-2">
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <NextLink
                  className={clsx(
                    "text-foreground hover:text-accent transition-colors",
                    "data-[active=true]:text-accent data-[active=true]:font-medium",
                  )}
                  href={item.href}
                >
                  {item.label}
                </NextLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden sm:flex items-center gap-2">

          {cartLink}
          {authLinks}
          {/* <div className="hidden lg:flex">{searchInput}</div>
          <div className="hidden md:flex">
            <Button
              className="text-sm font-normal"
              variant="tertiary"
              onPress={() => window.open(siteConfig.links.sponsor, "_blank")}
            >
              <HeartFilledIcon className="text-danger" />
              Sponsor
            </Button>
          </div> */}
        </div>

        <div className="flex sm:hidden items-center gap-2">
          <Link
            aria-label="Github"
            href={siteConfig.links.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            <GithubIcon className="text-muted" />
          </Link>
          <ThemeSwitch />
          {cartLink}
          <button
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
            className="p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  d="M6 18L18 6M6 6l12 12"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              ) : (
                <path
                  d="M4 6h16M4 12h16M4 18h16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              )}
            </svg>
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <div className="border-t border-separator sm:hidden">
          <div className="p-4">{searchInput}</div>
          <ul className="flex flex-col gap-2 px-4 pb-4">
            {siteConfig.navMenuItems.map((item, index) => (
              <li key={`${item.label}-${index}`}>
                <Link
                  className={clsx(
                    "block py-2 text-lg no-underline",
                    index === 2
                      ? "text-accent"
                      : index === siteConfig.navMenuItems.length - 1
                        ? "text-danger"
                        : "text-foreground",
                  )}
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">{authLinks}</li>
          </ul>
        </div>
      )}
    </nav>
  );
};
