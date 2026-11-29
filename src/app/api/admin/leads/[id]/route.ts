import { NextResponse } from "next/server";
import { isAuthenticatedAdmin } from "@/lib/admin-auth";
import { updateLead, deleteLead, LeadStatus } from "@/lib/leads-storage";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const isAuth = await isAuthenticatedAdmin();
  if (!isAuth) {
    return NextResponse.json({ success: false, message: "Non autorisé" }, { status: 401 });
  }

  const { id } = await params;
  try {
    const body = await request.json();
    const { status, notes } = body;

    const updated = updateLead(id, {
      status: status as LeadStatus | undefined,
      notes: typeof notes === "string" ? notes : undefined,
    });

    if (!updated) {
      return NextResponse.json({ success: false, message: "Dossier introuvable" }, { status: 404 });
    }

    return NextResponse.json({ success: true, lead: updated });
  } catch (error) {
    console.error("Erreur mise à jour dossier :", error);
    return NextResponse.json({ success: false, message: "Erreur serveur" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const isAuth = await isAuthenticatedAdmin();
  if (!isAuth) {
    return NextResponse.json({ success: false, message: "Non autorisé" }, { status: 401 });
  }

  const { id } = await params;
  const deleted = deleteLead(id);

  if (!deleted) {
    return NextResponse.json({ success: false, message: "Dossier introuvable" }, { status: 404 });
  }

  return NextResponse.json({ success: true, message: "Dossier supprimé" });
}
