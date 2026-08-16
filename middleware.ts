// middleware.ts

import {
  NextRequest,
  NextResponse,
} from "next/server";

const AUTH_ROUTES = [
  "/",
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
];

export function middleware(
  request: NextRequest
) {
  const token =
    request.cookies.get("token");

  const pathname =
    request.nextUrl.pathname;

  const isAuthRoute =
    AUTH_ROUTES.includes(pathname);

  if (!token && !isAuthRoute) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  if (token && isAuthRoute) {
    return NextResponse.redirect(
      new URL(
        "/dashboard",
        request.url
      )
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/dashboard/:path*",
    "/login",
    "/signup",
    "/forgot-password",
    "/reset-password",
  ],
};