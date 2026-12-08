import { NextResponse } from "next/server";
import { db } from "@/db";
import { availabilityRecords } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function POST(request: Request) {
  try {
    const { contractorId, date, status, note } = await request.json();
    if (!contractorId || !date) {
      return NextResponse.json({ error: "Missing contractorId or date" }, { status: 400 });
    }

    // Check if record exists
    const [existing] = await db
      .select()
      .from(availabilityRecords)
      .where(
        and(
          eq(availabilityRecords.contractorId, Number(contractorId)),
          eq(availabilityRecords.date, String(date))
        )
      );

    if (existing) {
      const [updated] = await db
        .update(availabilityRecords)
        .set({ status: status || "available", note: note || "" })
        .where(eq(availabilityRecords.id, existing.id))
        .returning();
      return NextResponse.json({ success: true, record: updated });
    } else {
      const [created] = await db
        .insert(availabilityRecords)
        .values({
          contractorId: Number(contractorId),
          date: String(date),
          status: status || "available",
          note: note || "",
        })
        .returning();
      return NextResponse.json({ success: true, record: created });
    }
  } catch (error) {
    console.error("Error updating availability:", error);
    return NextResponse.json({ error: "Failed to update availability" }, { status: 500 });
  }
}
