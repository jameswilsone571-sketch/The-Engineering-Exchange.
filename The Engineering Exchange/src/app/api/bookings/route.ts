import { NextResponse } from "next/server";
import { db } from "@/db";
import { bookings } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const data = await db.select().from(bookings);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch bookings" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      contractorId,
      companyId,
      contractorName,
      companyName,
      jobTitle,
      siteAddress,
      siteContactName,
      siteContactPhone,
      startDate,
      endDate,
      workingHours,
      agreedRate,
      rateType,
      totalDays,
      siteRules,
      inductionRequirements,
      ppeRequirements,
      additionalInstructions,
    } = body;

    const days = Number(totalDays) || 3;
    const rate = Number(agreedRate) || 35;
    const gross = rateType === "shift" ? days * rate : days * 10 * rate;
    const compFee = days * 50; // £50 per day
    const contFee = 25; // £25 flat

    const [newBooking] = await db
      .insert(bookings)
      .values({
        contractorId: contractorId ? Number(contractorId) : undefined,
        companyId: companyId ? Number(companyId) : undefined,
        contractorName: contractorName || "Contractor",
        companyName: companyName || "Engineering Client",
        jobTitle: jobTitle || "Specialist Maintenance Work",
        siteAddress: siteAddress || "Industrial Site UK",
        siteContactName: siteContactName || "Site Manager",
        siteContactPhone: siteContactPhone || "+44 7700 900000",
        startDate: startDate || new Date().toISOString().slice(0, 10),
        endDate: endDate || new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10),
        workingHours: workingHours || "07:00 - 19:00 (12h shift)",
        shiftDetails: "Standard engineering shift",
        agreedRate: String(rate),
        rateType: rateType || "hourly",
        totalDays: days,
        totalGrossAmount: String(gross),
        companyPlatformFee: String(compFee),
        contractorServiceFee: String(contFee),
        siteRules: siteRules || "Standard HSE guidelines. High-vis and PPE mandatory.",
        inductionRequirements: inductionRequirements || "Site gate induction on first morning.",
        ppeRequirements: ppeRequirements || "Full PPE required.",
        additionalInstructions: additionalInstructions || "",
        status: "Confirmed",
      })
      .returning();

    return NextResponse.json({ success: true, booking: newBooking });
  } catch (error) {
    console.error("Error creating booking:", error);
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, status } = await request.json();
    if (!id || !status) {
      return NextResponse.json({ error: "Missing id or status" }, { status: 400 });
    }

    const [updated] = await db
      .update(bookings)
      .set({ status })
      .where(eq(bookings.id, Number(id)))
      .returning();

    return NextResponse.json({ success: true, booking: updated });
  } catch (error) {
    console.error("Error updating booking:", error);
    return NextResponse.json({ error: "Failed to update booking" }, { status: 500 });
  }
}
