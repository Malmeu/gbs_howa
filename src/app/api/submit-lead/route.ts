import { NextResponse } from "next/server";
import { LeadSchema } from "@/types/lead";
import { saveNewLead } from "@/lib/leads-storage";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);

    // Protection anti-spam / anti-flood : max 10 soumissions par heure par adresse IP
    const rateCheck = checkRateLimit(clientIp, {
      keyPrefix: "submit_lead",
      maxRequests: 10,
      windowMs: 60 * 60 * 1000,
    });

    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: "Trop de demandes transmises récemment. Veuillez patienter avant de renouveler votre demande.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();

    // 1. Validation stricte du payload avec Zod
    const validation = LeadSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          errors: validation.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const leadData = validation.data;

    // 2. Génération d'un numéro de dossier unique
    const timestamp = Date.now().toString().slice(-6);
    const dossierNumber = `GBS-${new Date().getFullYear()}-${timestamp}`;

    // 3. Enregistrement persistant pour le tableau de bord administrateur GBS Conseil
    try {
      saveNewLead(leadData, dossierNumber);
    } catch (saveErr) {
      console.error("Erreur lors de la sauvegarde locale du lead :", saveErr);
    }

    // 4. Intégration HubSpot CRM
    const hubspotToken = process.env.HUBSPOT_ACCESS_TOKEN;

    if (hubspotToken) {
      try {
        // Envoi réel vers l'API HubSpot si le token est configuré
        const hubspotPayload = {
          properties: {
            email: leadData.email,
            firstname: leadData.prenom,
            lastname: leadData.nom,
            phone: leadData.telephone,
            zip: leadData.codePostal || "",
            city: leadData.ville || "",
            gbs_branche_assurance: leadData.branch,
            gbs_statut_professionnel: leadData.statutPro || leadData.regimeSocial || "Particulier",
            gbs_creneau_rappel: leadData.creneauRappel,
            hs_lead_status: "NEW",
            ...(leadData.utmSource && { utm_source: leadData.utmSource }),
            ...(leadData.utmMedium && { utm_medium: leadData.utmMedium }),
            ...(leadData.utmCampaign && { utm_campaign: leadData.utmCampaign }),
          },
        };

        await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${hubspotToken}`,
          },
          body: JSON.stringify(hubspotPayload),
        });
      } catch (err) {
        console.error("Erreur lors de l'envoi HubSpot (fallback local sécurisé) :", err);
      }
    } else {
      // Simulation locale pour développement et staging
      console.log(`[HubSpot Mock] Nouveau lead reçu - Dossier ${dossierNumber}:`, {
        contact: `${leadData.civilite} ${leadData.prenom} ${leadData.nom}`,
        email: leadData.email,
        phone: leadData.telephone,
        branch: leadData.branch,
        ville: `${leadData.codePostal || ""} ${leadData.ville || ""}`.trim() || "Non renseignée",
        pipelineStage: "Nouveau Lead Web",
      });
    }

    return NextResponse.json({
      success: true,
      dossierNumber,
      message: "Votre demande a été transmise à notre équipe de conseillers à Paris 16e.",
      lead: {
        nom: leadData.nom,
        prenom: leadData.prenom,
        email: leadData.email,
        branch: leadData.branch,
      },
    });
  } catch (error) {
    console.error("Erreur de traitement du lead :", error);
    return NextResponse.json(
      {
        success: false,
        message: "Une erreur interne est survenue lors de l'enregistrement de votre demande.",
      },
      { status: 500 }
    );
  }
}
