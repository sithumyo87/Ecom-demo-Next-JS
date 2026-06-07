"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Could not create account.");
      }

      const result = await signIn("credentials", {
        email,
        password,
        callbackUrl: "/",
        redirect: false,
      });

      window.location.href = result?.url ?? "/";
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Could not create account.",
      );
      setIsLoading(false);
    }
  };

  return (
    <section className="mx-auto flex max-w-md flex-col gap-6 pb-16 pt-8">
      <div>
        <p className="w-fit rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
          Create account
        </p>
        <h1 className="mt-5 text-4xl font-bold">Register</h1>
        <p className="mt-3 text-muted">
          Create a customer account stored in your XAMPP MySQL `nextlms`
          database.
        </p>
      </div>

      <form
        className="space-y-4 rounded-[1.5rem] border border-separator bg-surface p-6 shadow-surface"
        onSubmit={handleSubmit}
      >
        <label className="block space-y-2">
          <span className="text-sm font-semibold">Name</span>
          <input
            className="w-full rounded-xl border border-separator bg-background px-4 py-3 outline-none transition focus:border-accent"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>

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
            minLength={6}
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
          {isLoading ? "Creating account..." : "Create account"}
        </button>

        <p className="text-center text-sm text-muted">
          Already have an account?{" "}
          <a className="font-semibold text-accent" href="/login">
            Sign in
          </a>
        </p>
      </form>
    </section>
  );
}
