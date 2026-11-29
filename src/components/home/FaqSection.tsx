"use client";

import { useState } from "react";
import { FAQ_DATA } from "@/data/faq";
import { ChevronDown, Search } from "lucide-react";
import Link from "next/link";
import { FaqJsonLd } from "@/components/common/FaqJsonLd";

export function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [search, setSearch] = useState<string>("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ "senior-resiliation-loi-evin": true });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredFaq = FAQ_DATA.filter((item) => {
    const matchCategory = activeCategory === "all" || item.category === activeCategory;
    const matchSearch =
      search.trim() === "" ||
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <section className="py-20 bg-white">
      <FaqJsonLd />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gbs-gold/10 text-gbs-gold-dark text-xs font-bold px-3.5 py-1 rounded-md mb-3 border border-gbs-gold/20">
            Réponses & Devoir de Conseil
          </div>
          <h2 className="font-heading font-extrabold text-3xl text-stone-900 tracking-tight">
            Foire Aux Questions (FAQ)
          </h2>
          <p className="text-sm text-stone-600 mt-2">
            Comprenez en toute clarté vos droits : Mutuelle Senior, Loi Madelin, indemnités journalières et fiscalité du PER.
          </p>

          {/* Recherche instantanée */}
          <div className="mt-6 relative max-w-md mx-auto">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher : Senior, TNS, Madelin, PER, carence, retraite, BRSS..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-xs pl-10 pr-4 py-2.5 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-gbs-gold/30 focus:border-gbs-gold bg-stone-50/50"
            />
          </div>

          {/* Filtres par catégorie */}
          <div className="flex flex-wrap justify-center gap-2 mt-4 text-xs">
            {[
              { id: "all", label: "Toutes les questions" },
              { id: "sante-senior", label: "Mutuelle Santé Senior" },
              { id: "sante-tns", label: "Mutuelle Santé TNS" },
              { id: "prevoyance-tns", label: "Prévoyance TNS" },
              { id: "per-retraite", label: "PER Retraite" },
              { id: "cabinet", label: "Le Cabinet" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-gbs-anthracite text-white font-bold shadow-sm"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Liste Accordéon FAQ */}
        <div className="space-y-3">
          {filteredFaq.length === 0 ? (
            <div className="text-center py-10 text-stone-400 text-xs">
              Aucune question ne correspond à votre recherche.
            </div>
          ) : (
            filteredFaq.map((item) => {
              const isOpen = !!openIds[item.id];
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-stone-200 bg-stone-50/60 overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-heading font-bold text-stone-900 text-sm hover:text-gbs-gold transition-colors"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-stone-400 shrink-0 transition-transform ${
                        isOpen ? "rotate-180 text-gbs-gold" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-stone-600 leading-relaxed border-t border-stone-100 pt-3 bg-white">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/guides-et-faq"
            className="text-xs font-bold text-gbs-gold-dark hover:underline"
          >
            Consulter tous nos guides techniques et articles de fond →
          </Link>
        </div>
      </div>
    </section>
  );
}
