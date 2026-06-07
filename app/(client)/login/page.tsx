"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);
    const callbackUrl =
      new URLSearchParams(window.location.search).get("callbackUrl") ?? "/";

    const result = await signIn("credentials", {
      email,
      password,
      callbackUrl,
      redirect: false,
    });

    setIsLoading(false);

    if (result?.error) {
      setError("Invalid email or password.");

      return;
    }

    window.location.href = result?.url ?? "/";
  };

  return (
    <section className="mx-auto flex max-w-md flex-col gap-6 pb-16 pt-8">
      <div>
        <p className="w-fit rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
          Customer account
        </p>
        <h1 className="mt-5 text-4xl font-bold">Sign in</h1>
        <p className="mt-3 text-muted">
          Login as a customer, or use the admin account to enter the dashboard.
        </p>
      </div>

      <form
        className="space-y-4 rounded-[1.5rem] border border-separator bg-surface p-6 shadow-surface"
        onSubmit={handleSubmit}
      >
        <label className="block space-y-2">
          <span className="text-sm font-semibold">Email</span>
          <input
            className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-semibold">Password</span>
          <input
            className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
            required
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </label>

        {error && <p className="text-sm font-semibold text-danger">{error}</p>}

        <button
          className="button button--primary button--lg w-full rounded-full"
          disabled={isLoading}
          type="submit"
        >
          {isLoading ? "Signing in..." : "Sign in"}
        </button>

        <p className="text-center text-sm text-muted">
          New customer?{" "}
          <a className="font-semibold text-accent" href="/register">
            Create an account
          </a>
        </p>
      </form>
    </section>
  );
}
