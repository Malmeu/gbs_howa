"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push("/admin");
        router.refresh();
      } else {
        setError(data.message || "Mot de passe incorrect");
      }
    } catch {
      setError("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-900 via-stone-900 to-stone-950 text-white flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        {/* Logo GBS Conseil -> Retour Accueil */}
        <div className="flex justify-center mb-4">
          <Link
            href="/"
            title="Retourner à la page d'accueil de GBS Conseil"
            className="p-3 bg-white/10 hover:bg-white/15 rounded-2xl border border-white/15 hover:border-gbs-gold/40 backdrop-blur-md transition-all cursor-pointer group inline-block"
          >
            <Image
              src="/logo.png"
              alt="GBS Conseil — Retour Accueil"
              width={160}
              height={45}
              className="h-10 w-auto brightness-0 invert group-hover:scale-102 transition-transform"
            />
          </Link>
        </div>

        <div className="inline-flex items-center gap-1.5 bg-gbs-gold/15 text-gbs-gold-light border border-gbs-gold/30 text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Espace Administration & Suivi Leads</span>
        </div>

        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
          Cabinet GBS Conseil
        </h1>
        <p className="text-xs text-stone-400 mt-1">
          135 Avenue de Versailles, 75016 Paris • ORIAS 09 049 612
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold uppercase tracking-wider text-stone-300 mb-2"
              >
                Mot de passe d'accès cabinet
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Entrez votre mot de passe"
                  className="w-full bg-white/10 border border-white/20 rounded-xl pl-10 pr-10 py-3 text-sm text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-gbs-gold focus:border-gbs-gold"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-stone-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 text-xs text-center font-medium">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-gold py-3 px-4 rounded-xl font-heading font-bold text-sm text-white flex items-center justify-center gap-2 shadow-lg hover:shadow-gbs-gold/30 disabled:opacity-50 cursor-pointer"
            >
              {loading ? (
                <span>Vérification...</span>
              ) : (
                <>
                  <span>Accéder au tableau de bord</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center pt-2">
              <span className="text-[11px] text-stone-500">
                Mot de passe par défaut : <strong className="text-stone-300">gbs2009!</strong>
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
