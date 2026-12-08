import { NextResponse } from "next/server";
import { db } from "@/db";
import { timesheets, invoices } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const data = await db.select().from(timesheets);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch timesheets" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      bookingId,
      contractorId,
      contractorName,
      companyName,
      jobReference,
      siteAddress,
      workDate,
      startTime,
      finishTime,
      breakMinutes,
      totalHours,
      workDescription,
      additionalNotes,
    } = body;

    const [newTimesheet] = await db
      .insert(timesheets)
      .values({
        bookingId: bookingId ? Number(bookingId) : undefined,
        contractorId: contractorId ? Number(contractorId) : undefined,
        contractorName: contractorName || "Contractor",
        companyName: companyName || "Engineering Client",
        jobReference: jobReference || `JOB-${Math.floor(1000 + Math.random() * 9000)}`,
        siteAddress: siteAddress || "Industrial Site UK",
        workDate: workDate || new Date().toISOString().slice(0, 10),
        startTime: startTime || "07:00",
        finishTime: finishTime || "19:00",
        breakMinutes: Number(breakMinutes) || 60,
        totalHours: String(totalHours || "11.00"),
        workDescription: workDescription || "Completed scheduled maintenance tasks and handover inspection.",
        additionalNotes: additionalNotes || "",
        status: "Awaiting Site Manager Approval",
      })
      .returning();

    return NextResponse.json({ success: true, timesheet: newTimesheet });
  } catch (error) {
    console.error("Error submitting timesheet:", error);
    return NextResponse.json({ error: "Failed to submit timesheet" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, status, siteManagerName, siteManagerSignature } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "Missing timesheet id" }, { status: 400 });
    }

    const [updated] = await db
      .update(timesheets)
      .set({
        status: status || "Approved",
        siteManagerName: siteManagerName || "Site Manager",
        siteManagerSignature: siteManagerSignature || "Electronically Signed via Site Tablet",
        approvedAt: new Date(),
      })
      .where(eq(timesheets.id, Number(id)))
      .returning();

    // If approved, create or update invoice
    if (status === "Approved") {
      const gross = Number(updated.totalHours) * 35; // default £35/hr if no custom
      const contractorPayout = gross - 25; // £25 platform service fee
      const invNum = `INV-2026-${Math.floor(100 + Math.random() * 900)}`;

      const releaseDate = new Date();
      releaseDate.setDate(releaseDate.getDate() + 7); // 7-day holding period

      await db.insert(invoices).values({
        invoiceNumber: invNum,
        bookingId: updated.bookingId,
        timesheetId: updated.id,
        companyName: updated.companyName,
        contractorName: updated.contractorName,
        issueDate: new Date().toISOString().slice(0, 10),
        dueDate: new Date(Date.now() + 86400000 * 14).toISOString().slice(0, 10),
        grossAmount: String(gross.toFixed(2)),
        companyHiringFee: "50.00",
        contractorServiceFee: "25.00",
        contractorPayout: String(contractorPayout.toFixed(2)),
        status: "Payment Held",
        holdingReleaseDate: releaseDate.toISOString().slice(0, 10),
        notes: "Approved timesheet. Payment in 7-day holding window for dispute resolution prior to release.",
      });
    }

    return NextResponse.json({ success: true, timesheet: updated });
  } catch (error) {
    console.error("Error approving timesheet:", error);
    return NextResponse.json({ error: "Failed to update timesheet" }, { status: 500 });
  }
}
