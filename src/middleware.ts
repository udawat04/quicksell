import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const token = await getToken({
    req,
    secret: process.env.AUTH_SECRET,
  });

  const host = req.headers.get("host") || "";
  const pathname = req.nextUrl.pathname;

  const subdomain = host.split(".")[0];

  // -------------------------
  // SUPER ADMIN
  // -------------------------
  if (pathname.startsWith("/dashboard")) {
    if (!token || token.role !== "SUPER_ADMIN") {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  // -------------------------
  // SELLER ADMIN
  // -------------------------
  if (pathname.startsWith("/admin")) {
    if (!token || token.role !== "SELLER") {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    if (token.sellerSlug && subdomain) {
      if (token.sellerSlug !== subdomain) {
        return NextResponse.redirect(new URL("/login", req.url));
      }
    }
  }

  // -------------------------
  // SUBDOMAIN ROUTING (IMPORTANT FIX)
  // -------------------------
  const isLocalhostRoot =
    host === "localhost:3000" || host.startsWith("localhost");

  const isSubdomain =
    subdomain &&
    subdomain !== "localhost" &&
    subdomain !== "www";

  // If subdomain exists → rewrite to /[slug]
  if (isSubdomain) {
    const url = req.nextUrl.clone();
    url.pathname = `/${subdomain}${pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|favicon.ico).*)"],
};