"use client";

import { useState } from "react";
import { Mail, Copy, Check } from "lucide-react";
import { getMailtoUrl, copyToClipboard } from "@/lib/email-helpers";

interface SmartEmailButtonProps {
  email: string;
  subject?: string;
  label?: string;
  className?: string;
  showCopyButton?: boolean;
}

export function SmartEmailButton({
  email,
  subject,
  label,
  className = "",
  showCopyButton = true,
}: SmartEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const mailtoUrl = getMailtoUrl({ to: email, subject });

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const success = await copyToClipboard(email);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="inline-flex items-center gap-1.5 group/email">
      <a
        href={mailtoUrl}
        className={className || "font-heading font-bold text-stone-900 hover:text-gbs-gold-dark hover:underline transition-colors"}
        title={`Envoyer un email à ${email}`}
      >
        {label || email}
      </a>

      {showCopyButton && (
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copier l'adresse email"
          title={copied ? "Adresse email copiée !" : "Copier l'adresse email dans le presse-papier"}
          className={`p-1 rounded-md text-xs transition-all cursor-pointer ${
            copied
              ? "bg-emerald-100 text-emerald-800"
              : "text-stone-400 hover:text-stone-700 hover:bg-stone-100"
          }`}
        >
          {copied ? (
            <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-800">
              <Check className="w-3 h-3 text-emerald-600" />
              <span>Copié</span>
            </span>
          ) : (
            <Copy className="w-3 h-3" />
          )}
        </button>
      )}
    </div>
  );
}
