import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isInternalLocaleRewrite = request.headers.get("x-botx-locale-rewrite") === "1";

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    if (isInternalLocaleRewrite) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
    return NextResponse.redirect(url);
  }

  if (
    pathname === "/zh" ||
    pathname.startsWith("/zh/") ||
    pathname === "/fr" ||
    pathname.startsWith("/fr/")
  ) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  const headers = new Headers(request.headers);
  headers.set("x-botx-locale-rewrite", "1");
  return NextResponse.rewrite(url, { request: { headers } });
}

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
