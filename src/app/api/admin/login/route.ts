import { NextResponse } from "next/server";
import { checkAdminPassword, createSessionToken, COOKIE_NAME } from "@/lib/admin-auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);

    // Protection anti-brute-force : max 5 tentatives par tranche de 15 minutes
    const rateCheck = checkRateLimit(clientIp, {
      keyPrefix: "admin_login",
      maxRequests: 5,
      windowMs: 15 * 60 * 1000,
    });

    if (!rateCheck.allowed) {
      const waitMinutes = Math.ceil((rateCheck.resetTime - Date.now()) / 60000);
      return NextResponse.json(
        {
          success: false,
          message: `Trop de tentatives de connexion échouées. Par mesure de sécurité, veuillez patienter ${waitMinutes} minute(s).`,
        },
        { status: 429 }
      );
    }

    const { password } = await request.json();

    if (!password || !checkAdminPassword(password)) {
      return NextResponse.json(
        {
          success: false,
          message: `Mot de passe incorrect (${rateCheck.remaining} essai(s) restant(s))`,
        },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const response = NextResponse.json({
      success: true,
      message: "Connexion réussie",
    });

    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60, // 7 jours
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Erreur login admin :", error);
    return NextResponse.json(
      { success: false, message: "Erreur serveur" },
      { status: 500 }
    );
  }
}
