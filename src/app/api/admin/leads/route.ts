import { NextResponse } from "next/server";
import { isAuthenticatedAdmin } from "@/lib/admin-auth";
import { getAllLeads, getLeadsStatistics } from "@/lib/leads-storage";

export async function GET() {
  const isAuth = await isAuthenticatedAdmin();
  if (!isAuth) {
    return NextResponse.json({ success: false, message: "Non autorisé" }, { status: 401 });
  }

  const leads = getAllLeads();
  const statistics = getLeadsStatistics();

  return NextResponse.json({
    success: true,
    leads,
    statistics,
  });
}
