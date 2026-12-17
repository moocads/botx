import { NextResponse, type NextRequest } from "next/server";
import { dedicatedProductSlugs, isCatalogProductSlug } from "@/lib/product-routes";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isInternalLocaleRewrite = request.headers.get("x-botx-locale-rewrite") === "1";

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    if (isInternalLocaleRewrite) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  const productSlug = pathname.match(/^\/(?:zh\/|fr\/)?products\/([^/]+)\/?$/)?.[1];
  if (productSlug && !isPublishedProduct(productSlug)) {
    // Reject unknown product URLs before Next sends a partial HTML response.
    const url = request.nextUrl.clone();
    url.pathname = "/_not-found";
    return NextResponse.rewrite(url, { headers: { "X-Robots-Tag": "noindex" } });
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

function isPublishedProduct(encodedSlug: string) {
  try {
    const slug = decodeURIComponent(encodedSlug);
    return isCatalogProductSlug(slug) || dedicatedProductSlugs.some((product) => product === slug);
  } catch {
    return false;
  }
}

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
