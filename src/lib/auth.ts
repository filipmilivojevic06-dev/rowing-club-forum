import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";
import { db } from "@/lib/db";
import type { User } from "@/generated/prisma/client";

const COOKIE_NAME = "session";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 30; // 30 days

function getSecretKey() {
  const secret = process.env.SESSION_SECRET;
  if (!secret) {
    throw new Error("SESSION_SECRET environment variable is not set");
  }
  return new TextEncoder().encode(secret);
}

export async function createSession(userId: string) {
  const token = await new SignJWT({ sub: userId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(getSecretKey());

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });
}

export async function destroySession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

/** Reads the session cookie and loads the current user fresh from the DB. Cached per request. */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  let userId: string | undefined;
  try {
    const { payload } = await jwtVerify(token, getSecretKey());
    userId = typeof payload.sub === "string" ? payload.sub : undefined;
  } catch {
    return null;
  }
  if (!userId) return null;

  return db.user.findUnique({ where: { id: userId } });
});

export class AuthError extends Error {}

/** For use inside Server Actions: returns the logged-in user or throws. */
export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) throw new AuthError("You must be signed in.");
  return user;
}

/** For use inside Server Actions: returns the logged-in, approved member or throws. */
export async function requireApprovedMember(): Promise<User> {
  const user = await requireUser();
  if (user.status !== "APPROVED") {
    throw new AuthError("Your account is not an approved member yet.");
  }
  return user;
}

/** For use inside Server Actions: returns the logged-in admin or throws. */
export async function requireAdmin(): Promise<User> {
  const user = await requireUser();
  if (user.role !== "ADMIN") {
    throw new AuthError("Admin access required.");
  }
  return user;
}

/** For use inside Server Components (pages/layouts): redirects instead of throwing. */
export async function requirePageUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

export async function requirePageApprovedMember(): Promise<User> {
  const user = await requirePageUser();
  if (user.status !== "APPROVED") redirect("/pending");
  return user;
}

export async function requirePageAdmin(): Promise<User> {
  const user = await requirePageUser();
  if (user.role !== "ADMIN") redirect("/forum");
  return user;
}
