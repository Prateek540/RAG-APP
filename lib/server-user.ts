// lib/server-user.ts

import { cookies } from "next/headers";

export async function getCurrentUser() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    console.error(
      "NEXT_PUBLIC_API_URL is not set"
    );
    return null;
  }

  try {
    const cookieStore = await cookies();
    const cookieHeader = cookieStore.toString();

    const response = await fetch(
      new URL("/api/me", apiUrl),
      {
        headers: cookieHeader
          ? {
              cookie: cookieHeader,
            }
          : undefined,
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch (error) {
    console.error(
      "Failed to fetch current user",
      error
    );
    return null;
  }
}
