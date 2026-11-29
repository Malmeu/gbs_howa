"use client";

import { useState } from "react";
import Link from "next/link";
import { GUIDES } from "@/data/guides";
import { FAQ_DATA } from "@/data/faq";
import { Search, BookOpen, HelpCircle, ArrowRight, Clock, Calendar } from "lucide-react";
import { FaqJsonLd } from "@/components/common/FaqJsonLd";

export default function GuidesEtFaqPage() {
  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<"guides" | "faq">("guides");

  const filteredGuides = GUIDES.filter(
    (g) =>
      g.title.toLowerCase().includes(search.toLowerCase()) ||
      g.excerpt.toLowerCase().includes(search.toLowerCase())
  );

  const filteredFaq = FAQ_DATA.filter(
    (f) =>
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <FaqJsonLd />
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-gbs-gold-dark bg-gbs-gold/10 px-3 py-1 rounded-md border border-gbs-gold/20">
            Centre de Connaissances
          </span>
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-brand-dark tracking-tight mt-3">
            Guides Pratiques & Foire Aux Questions
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mt-3">
            Comprenez tous les mécanismes de l'assurance : déductibilité fiscale, démarches de résiliation et optimisation de vos garanties.
          </p>

          {/* Recherche */}
          <div className="mt-8 relative max-w-lg mx-auto">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher un guide ou une question (ex: Lemoine, Madelin, BRSS)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-sm pl-12 pr-4 py-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-navy/30 bg-white shadow-sm"
            />
          </div>

          {/* Onglets */}
          <div className="flex justify-center gap-3 mt-6">
            <button
              onClick={() => setTab("guides")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs transition-all ${
                tab === "guides"
                  ? "bg-brand-navy text-white shadow-md"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              <BookOpen className="w-4 h-4" /> Guides d'Experts ({filteredGuides.length})
            </button>
            <button
              onClick={() => setTab("faq")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs transition-all ${
                tab === "faq"
                  ? "bg-brand-navy text-white shadow-md"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              <HelpCircle className="w-4 h-4" /> FAQ Instantanée ({filteredFaq.length})
            </button>
          </div>
        </div>

        {/* VUE GUIDES */}
        {tab === "guides" && (
          <div className="space-y-6">
            {filteredGuides.map((guide) => (
              <article
                key={guide.slug}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                    <span className="font-semibold text-brand-navy bg-blue-50 px-2.5 py-0.5 rounded-md">
                      {guide.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> Lecture : {guide.readingTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {guide.publishDate}
                    </span>
                  </div>

                  <h2 className="font-heading font-bold text-xl sm:text-2xl text-brand-dark mb-2">
                    <Link href={`/guides-et-faq/${guide.slug}`} className="hover:text-brand-navy transition-colors">
                      {guide.title}
                    </Link>
                  </h2>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6">
                    {guide.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/guides-et-faq/${guide.slug}`}
                    className="inline-flex items-center gap-1.5 font-heading font-bold text-xs sm:text-sm text-brand-navy hover:text-blue-700"
                  >
                    <span>Lire le guide complet</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/devis"
                    className="text-xs text-amber-700 font-semibold bg-amber-50 px-3 py-1.5 rounded-lg hover:bg-amber-100"
                  >
                    Demander l'étude liée →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* VUE FAQ */}
        {tab === "faq" && (
          <div className="space-y-4">
            {filteredFaq.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm"
              >
                <h3 className="font-heading font-bold text-base text-brand-dark mb-2">
                  {item.question}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
