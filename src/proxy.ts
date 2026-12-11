import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale } from "@/i18n/config";

// Rotas de primeiro nível do novo site (sem prefixo de idioma).
const SITE_ROUTES = new Set(["", "about", "products", "blog", "faq", "feedback", "contact", "privacy", "terms", "cookies"]);

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const [first = ""] = pathname.split("/").filter(Boolean);
  if (isLocale(first)) return;

  const locale = req.headers.get("accept-language")?.toLowerCase().startsWith("en") ? "en" : defaultLocale;
  const url = req.nextUrl.clone();

  // URLs antigas do blog (/meu-post) → /pt/blog/meu-post (301 preserva SEO)
  if (!SITE_ROUTES.has(first) && pathname.split("/").filter(Boolean).length === 1) {
    url.pathname = `/pt/blog/${first}`;
    return NextResponse.redirect(url, 301);
  }

  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*|sitemap.xml|robots.txt).*)"],
};
