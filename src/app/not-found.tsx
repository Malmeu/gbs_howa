import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-stone-50 px-4 py-16">
      <div className="max-w-md w-full text-center bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-xl space-y-5">
        <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark bg-stone-100 px-3 py-1 rounded-lg border border-stone-200">
          Erreur 404
        </span>
        <h1 className="font-heading font-extrabold text-3xl text-stone-900 tracking-tight">
          Page Introuvable
        </h1>
        <p className="text-xs text-stone-600 leading-relaxed">
          La page que vous recherchez n'existe pas ou a été déplacée. Vous pouvez retourner à l'accueil ou contacter un conseiller GBS Conseil.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-white font-medium text-xs px-5 py-3 rounded-xl transition-all shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            Retourner à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}
