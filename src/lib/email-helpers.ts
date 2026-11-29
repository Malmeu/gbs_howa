/**
 * Utilitaires d'envoi et de composition d'email universels
 * Compatibles 100% avec Windows, macOS, iOS (iPhone/iPad), Android et webmails (Gmail, Outlook)
 */

export interface EmailComposeOptions {
  to: string;
  subject?: string;
  body?: string;
  cc?: string;
  bcc?: string;
}

/**
 * Génère une URL mailto: strictement encodée (RFC 2368)
 * Évite les bugs sous Windows (Windows Mail, Outlook) et iOS où les espaces ou accents non encodés échouent
 */
export function getMailtoUrl(options: EmailComposeOptions): string {
  const { to, subject, body, cc, bcc } = options;
  const params: string[] = [];

  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  if (cc) params.push(`cc=${encodeURIComponent(cc)}`);
  if (bcc) params.push(`bcc=${encodeURIComponent(bcc)}`);

  const queryString = params.length > 0 ? `?${params.join("&")}` : "";
  return `mailto:${to}${queryString}`;
}

/**
 * Génère une URL d'ouverture directe dans Gmail Web (navigateur)
 * Très utile sur PC Windows lorsque le client mail local n'est pas configuré
 */
export function getGmailWebComposeUrl(options: EmailComposeOptions): string {
  const { to, subject, body, cc, bcc } = options;
  const url = new URL("https://mail.google.com/mail/?view=cm&fs=1");
  url.searchParams.set("to", to);
  if (subject) url.searchParams.set("su", subject);
  if (body) url.searchParams.set("body", body);
  if (cc) url.searchParams.set("cc", cc);
  if (bcc) url.searchParams.set("bcc", bcc);
  return url.toString();
}

/**
 * Génère une URL d'ouverture directe dans Outlook Web / Office 365
 */
export function getOutlookWebComposeUrl(options: EmailComposeOptions): string {
  const { to, subject, body } = options;
  const url = new URL("https://outlook.live.com/mail/0/deeplink/compose");
  url.searchParams.set("to", to);
  if (subject) url.searchParams.set("subject", subject);
  if (body) url.searchParams.set("body", body);
  return url.toString();
}

/**
 * Copie un texte dans le presse-papier avec double fallback (Navigator API + textarea DOM)
 * Garanti de fonctionner sur mobile (Safari iOS, Chrome Android) et PC Windows (Edge, Chrome, Firefox)
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof window === "undefined") return false;

  // 1. API moderne Clipboard
  if (navigator?.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Échec éventuel si permissions restreintes, on bascule sur le fallback
    }
  }

  // 2. Fallback universel compatible tous OS et webview mobiles
  try {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.width = "2em";
    textArea.style.height = "2em";
    textArea.style.padding = "0";
    textArea.style.border = "none";
    textArea.style.outline = "none";
    textArea.style.boxShadow = "none";
    textArea.style.background = "transparent";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand("copy");
    document.body.removeChild(textArea);
    return successful;
  } catch {
    return false;
  }
}

/**
 * Génère un modèle d'email pré-rempli professionnel pour le courtier
 */
export function generateLeadEmailTemplate(lead: {
  id: string;
  civilite?: string;
  prenom: string;
  nom: string;
  branch: string;
}): { subject: string; body: string } {
  const branchLabels: Record<string, string> = {
    "mutuelle-sante-senior": "Mutuelle Santé Senior",
    "mutuelle-sante-tns": "Mutuelle Santé TNS",
    "prevoyance-tns": "Prévoyance TNS",
    "per-retraite": "Plan Épargne Retraite (PER)",
    "audit-contrats": "Audit de vos contrats d'assurance",
    "mutuelle-sante": "Mutuelle Santé",
    "prevoyance": "Prévoyance & Loi Madelin",
    "assurance-emprunteur": "Assurance Emprunteur (Loi Lemoine)",
    "assurance-internationale": "Assurance Internationale",
  };

  const branchLabel = branchLabels[lead.branch] || "Assurance";
  const civilite = lead.civilite ? `${lead.civilite} ` : "";

  const subject = `Votre demande d'étude ${branchLabel} - GBS Conseil (Réf : ${lead.id})`;

  const body = `Bonjour ${civilite}${lead.nom},

Je fais suite à votre demande déposée sur notre site internet concernant votre contrat d'${branchLabel.toLowerCase()} (Dossier N° ${lead.id}).

En tant que cabinet de courtage indépendant, nous avons bien pris en compte les éléments de votre dossier. Afin de finaliser votre comparatif auprès de nos 20 compagnies partenaires et de vous faire parvenir l'étude tarifaire la plus avantageuse, nous sommes à votre entière disposition :

• Par téléphone au 09 54 21 30 17
• En répondant directement à cet email avec vos éventuelles pièces justificatives

Restant à votre écoute pour défendre au mieux vos intérêts,

Bien cordialement,

Grégory Ben Daoud
Fondateur & Courtier en assurances
Cabinet GBS Conseil
135 Avenue de Versailles, 75016 Paris
Tél : 09 54 21 30 17 | N° ORIAS : 09 049 612`;

  return { subject, body };
}
