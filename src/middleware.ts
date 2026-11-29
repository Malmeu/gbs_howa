import { NextResponse, type NextRequest } from "next/server";

const COOKIE_NAME = "gbs_admin_session";
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || "gbs-conseil-paris-16-secret-session-key-2009";

/**
 * Vérification cryptographique du jeton HMAC SHA-256 via Web Crypto API (compatible Edge & Node)
 */
async function verifyHmacToken(token: string): Promise<boolean> {
  if (!token || !token.includes(".")) return false;
  const [timestamp, signature] = token.split(".");

  // Expiration à 7 jours
  const tokenAge = Date.now() - parseInt(timestamp, 10);
  if (isNaN(tokenAge) || tokenAge < 0 || tokenAge > 7 * 24 * 60 * 60 * 1000) {
    return false;
  }

  try {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(SESSION_SECRET),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"]
    );

    const signatureBuffer = await crypto.subtle.sign(
      "HMAC",
      key,
      encoder.encode(timestamp)
    );

    const expectedSignature = Array.from(new Uint8Array(signatureBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");

    return signature === expectedSignature;
  } catch {
    return false;
  }
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = request.headers.get("host") || "gbs-conseil.com";
  const proto = request.headers.get("x-forwarded-proto");

  // 1. FORÇAGE STRICT HTTPS : Redirection permanente 301 de HTTP vers HTTPS en production
  if (process.env.NODE_ENV === "production" && proto === "http") {
    const httpsUrl = `https://${host}${request.nextUrl.pathname}${request.nextUrl.search}`;
    return NextResponse.redirect(httpsUrl, 301);
  }

  // 2. Protection de l'espace administrateur (sauf la page de login)
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const sessionCookie = request.cookies.get(COOKIE_NAME);

    if (!sessionCookie?.value || !(await verifyHmacToken(sessionCookie.value))) {
      const loginUrl = new URL("/admin/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // 3. Protection des routes API d'administration
  if (pathname.startsWith("/api/admin/") && !pathname.startsWith("/api/admin/login")) {
    const sessionCookie = request.cookies.get(COOKIE_NAME);

    if (!sessionCookie?.value || !(await verifyHmacToken(sessionCookie.value))) {
      return NextResponse.json(
        { success: false, message: "Accès non autorisé : session invalide ou expirée" },
        { status: 401 }
      );
    }
  }

  // 4. Ajout des en-têtes de sécurité stricts (HSTS, etc.)
  const response = NextResponse.next();
  response.headers.set(
    "Strict-Transport-Security",
    "max-age=63072000; includeSubDomains; preload"
  );
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public assets (.png, .jpg, .webp, .svg, .ico)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff|woff2)$).*)",
  ],
};
