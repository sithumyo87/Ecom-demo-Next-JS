import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

import { verifyUserCredentials } from "@/lib/users";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET ?? "development-auth-secret",
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },
  providers: [
    CredentialsProvider({
      name: "Email Login",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "admin@example.com",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "admin123",
        },
      },
      async authorize(credentials) {
        const email = credentials?.email?.toLowerCase() ?? "";
        const password = credentials?.password ?? "";
        const adminEmail = process.env.ADMIN_EMAIL ?? "admin@example.com";
        const adminPassword = process.env.ADMIN_PASSWORD ?? "admin123";

        if (email === adminEmail.toLowerCase() && password === adminPassword) {
          return {
            id: "admin-user",
            email: adminEmail,
            name: "Admin User",
            role: "admin",
          };
        }

        return verifyUserCredentials(email, password);
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role =
          (user as { role?: "admin" | "client" }).role ?? "client";
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as { id?: string }).id = String(token.id ?? "");
        (session.user as { role?: "admin" | "client" }).role =
          (token.role as "admin" | "client") ?? "client";
      }

      return session;
    },
  },
};
