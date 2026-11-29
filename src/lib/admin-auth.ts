import { cookies } from "next/headers";
import crypto from "crypto";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "gbs2009!";
const SESSION_SECRET = process.env.ADMIN_SESSION_SECRET || "gbs-conseil-paris-16-secret-session-key-2009";
export const COOKIE_NAME = "gbs_admin_session";

// Crée un jeton signé
export function createSessionToken(): string {
  const timestamp = Date.now().toString();
  const signature = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(timestamp)
    .digest("hex");
  return `${timestamp}.${signature}`;
}

// Vérifie la validité du jeton
export function verifySessionToken(token: string): boolean {
  if (!token || !token.includes(".")) return false;
  const [timestamp, signature] = token.split(".");

  // Expiration à 7 jours
  const tokenAge = Date.now() - parseInt(timestamp, 10);
  if (isNaN(tokenAge) || tokenAge < 0 || tokenAge > 7 * 24 * 60 * 60 * 1000) {
    return false;
  }

  try {
    const expectedSignature = crypto
      .createHmac("sha256", SESSION_SECRET)
      .update(timestamp)
      .digest("hex");

    const sigBuf = Buffer.from(signature, "hex");
    const expBuf = Buffer.from(expectedSignature, "hex");

    if (sigBuf.length === 0 || sigBuf.length !== expBuf.length) {
      return false;
    }

    return crypto.timingSafeEqual(sigBuf, expBuf);
  } catch {
    return false;
  }
}

// Vérifie le mot de passe
export function checkAdminPassword(password: string): boolean {
  return password === ADMIN_PASSWORD;
}

// Vérifie si la requête actuelle dispose d'une session admin valide
export async function isAuthenticatedAdmin(): Promise<boolean> {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get(COOKIE_NAME);
  if (!sessionCookie?.value) return false;
  return verifySessionToken(sessionCookie.value);
}
