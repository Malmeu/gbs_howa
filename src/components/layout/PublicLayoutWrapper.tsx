"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyMobileBar } from "@/components/layout/StickyMobileBar";
import { CookieBanner } from "@/components/layout/CookieBanner";

export function PublicLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  // Si on est sur l'espace d'administration (/admin, /admin/login),
  // on masque complètement la navbar publique, le footer, la barre mobile et les cookies
  if (isAdmin) {
    return <main className="w-full min-h-screen">{children}</main>;
  }

  // Sur le reste du site public, on affiche l'architecture complète
  return (
    <div className="min-h-screen flex flex-col pb-14 md:pb-0">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <StickyMobileBar />
      <CookieBanner />
    </div>
  );
}
