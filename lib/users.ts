import { randomBytes, scryptSync, timingSafeEqual } from "crypto";

import { ResultSetHeader, RowDataPacket } from "mysql2";

import { db } from "@/lib/db";

export type AppUser = {
  id: string;
  name: string;
  email: string;
  role: "admin" | "client";
};

type UserRow = RowDataPacket & {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: "admin" | "client";
};

function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");

  return `${salt}:${hash}`;
}

function verifyPassword(password: string, storedPassword: string) {
  const [salt, storedHash] = storedPassword.split(":");

  if (!salt || !storedHash) {
    return false;
  }

  const hashBuffer = scryptSync(password, salt, 64);
  const storedHashBuffer = Buffer.from(storedHash, "hex");

  return (
    hashBuffer.length === storedHashBuffer.length &&
    timingSafeEqual(
      hashBuffer as unknown as Uint8Array,
      storedHashBuffer as unknown as Uint8Array,
    )
  );
}

export async function ensureUsersTable() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role ENUM('admin', 'client') NOT NULL DEFAULT 'client',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);
}

export async function getUserByEmail(email: string) {
  await ensureUsersTable();

  const [rows] = await db.query<UserRow[]>(
    "SELECT * FROM users WHERE email = ? LIMIT 1",
    [email],
  );

  return rows[0] ?? null;
}

export async function createClientUser({
  name,
  email,
  password,
}: {
  name: string;
  email: string;
  password: string;
}) {
  await ensureUsersTable();

  const [result] = await db.query<ResultSetHeader>(
    `
      INSERT INTO users (name, email, password_hash, role)
      VALUES (?, ?, ?, 'client')
    `,
    [name, email.toLowerCase(), hashPassword(password)],
  );

  return {
    id: String(result.insertId),
    name,
    email: email.toLowerCase(),
    role: "client" as const,
  };
}

export async function verifyUserCredentials(email: string, password: string) {
  const user = await getUserByEmail(email.toLowerCase());

  if (!user || !verifyPassword(password, user.password_hash)) {
    return null;
  }

  return {
    id: String(user.id),
    name: user.name,
    email: user.email,
    role: user.role,
  };
}
