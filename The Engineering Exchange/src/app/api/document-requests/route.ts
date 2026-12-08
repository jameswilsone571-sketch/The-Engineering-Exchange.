import { NextResponse } from "next/server";
import { db } from "@/db";
import { documentAccessRequests } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const data = await db.select().from(documentAccessRequests);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch document requests" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      documentId,
      documentTitle,
      contractorId,
      companyId,
      companyName,
      requesterName,
      reason,
    } = body;

    const [newReq] = await db
      .insert(documentAccessRequests)
      .values({
        documentId: documentId ? Number(documentId) : undefined,
        documentTitle: documentTitle || "Restricted Document",
        contractorId: contractorId ? Number(contractorId) : undefined,
        companyId: companyId ? Number(companyId) : undefined,
        companyName: companyName || "Engineering Company",
        requesterName: requesterName || "Site Manager",
        reason: reason || "Compliance verification for upcoming contract work.",
        status: "Access Requested",
      })
      .returning();

    return NextResponse.json({ success: true, request: newReq });
  } catch (error) {
    console.error("Error creating document access request:", error);
    return NextResponse.json({ error: "Failed to request access" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, status } = await request.json();
    if (!id || !status) {
      return NextResponse.json({ error: "Missing id or status" }, { status: 400 });
    }

    const [updated] = await db
      .update(documentAccessRequests)
      .set({
        status,
        respondedAt: new Date(),
      })
      .where(eq(documentAccessRequests.id, Number(id)))
      .returning();

    return NextResponse.json({ success: true, request: updated });
  } catch (error) {
    console.error("Error updating document request:", error);
    return NextResponse.json({ error: "Failed to update access request" }, { status: 500 });
  }
}
