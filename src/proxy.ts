import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/content/services";
import { work } from "@/content/work";

const known: Record<string, Set<string>> = {
  work: new Set(work.map((item) => item.slug)),
  services: new Set(services.map((item) => item.slug)),
};

/**
 * Unknown case studies and services (/work/anything, /services/anything) would
 * otherwise render the 404 page with a 200 status, because the page has already
 * started streaming. Rewriting them to a path with no route makes Next.js send
 * a real 404.
 */
export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (slug && !known[section]?.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/_unknown-page", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/work/:slug", "/services/:slug"],
};
