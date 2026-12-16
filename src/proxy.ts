import { NextResponse, type NextRequest } from "next/server";
import { isPriceCheckPathAllowed } from "@/lib/price-check-routes";

/**
 * The price-check deploy serves one page. Hub articles, search, and the
 * quiz stay off menopausepricecheck.com.
 */
export function proxy(request: NextRequest) {
  if (process.env.NEXT_PUBLIC_SITE !== "price-check") {
    return NextResponse.next();
  }
  const { pathname } = request.nextUrl;
  if (isPriceCheckPathAllowed(pathname)) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = "/price-check-lost";
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
