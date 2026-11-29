import { Metadata } from "next";
import { GUIDES } from "@/data/guides";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Calendar, ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";

export async function generateStaticParams() {
  return GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    return {
      title: "Guide non trouvé | GBS Conseil",
    };
  }

  return {
    title: guide.title,
    description: guide.excerpt,
    alternates: {
      canonical: `https://gbs-conseil.com/guides-et-faq/${guide.slug}`,
    },
    openGraph: {
      title: `${guide.title} | GBS Conseil`,
      description: guide.excerpt,
      url: `https://gbs-conseil.com/guides-et-faq/${guide.slug}`,
      type: "article",
      publishedTime: "2026-01-15T09:00:00.000Z",
      authors: ["Grégory Ben Daoud — GBS Conseil"],
    },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": guide.title,
    "description": guide.excerpt,
    "author": {
      "@type": "Person",
      "name": "Grégory Ben Daoud",
      "jobTitle": "Courtier Fondateur GBS Conseil",
      "url": "https://gbs-conseil.com/le-cabinet",
    },
    "publisher": {
      "@type": "Organization",
      "name": "GBS Conseil",
      "logo": {
        "@type": "ImageObject",
        "url": "https://gbs-conseil.com/logo.png",
      },
    },
    "datePublished": "2026-01-15",
    "inLanguage": "fr-FR",
    "mainEntityOfPage": `https://gbs-conseil.com/guides-et-faq/${guide.slug}`,
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div className="max-w-3xl mx-auto">
        <Link
          href="/guides-et-faq"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-dark mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Retour aux guides et FAQ
        </Link>

        <article className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-xl space-y-6">
          <div className="flex items-center gap-3 text-xs text-slate-400">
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

          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-brand-dark tracking-tight leading-tight">
            {guide.title}
          </h1>

          <p className="text-base text-slate-600 font-medium leading-relaxed border-l-4 border-brand-amber pl-4 italic">
            {guide.excerpt}
          </p>

          <div className="space-y-4 pt-4 text-sm text-slate-700 leading-relaxed border-t border-slate-100">
            {guide.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Bloc d'action dans l'article */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 mt-8 space-y-3">
            <div className="font-heading font-bold text-brand-dark text-base">
              Besoin d'un accompagnement personnalisé sur ce sujet ?
            </div>
            <p className="text-xs text-slate-500">
              Nos conseillers à Paris 16e sont à votre disposition pour vous délivrer une étude comparative gratuite et sans aucun engagement.
            </p>
            <div className="pt-2">
              <Link
                href="/devis"
                className="inline-flex items-center gap-2 bg-brand-navy hover:bg-blue-900 text-white font-semibold text-xs px-5 py-3 rounded-xl shadow-md transition-all"
              >
                <span>Demander une étude gratuite</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
