import { NextResponse } from "next/server";
import { db } from "@/db";
import { jobs, jobApplications } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  try {
    const data = await db.select().from(jobs).orderBy(desc(jobs.createdAt));
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Check if it's an application or new job
    if (body.action === "apply") {
      const { jobId, contractorId, contractorName, coverNote, proposedRate } = body;
      const [app] = await db
        .insert(jobApplications)
        .values({
          jobId: Number(jobId),
          contractorId: contractorId ? Number(contractorId) : undefined,
          contractorName: contractorName || "Contractor Applicant",
          coverNote: coverNote || "Experienced contractor available for immediate deployment.",
          proposedRate: String(proposedRate || "35.00"),
          status: "Submitted",
        })
        .returning();

      // increment application count on job
      const [currJob] = await db.select().from(jobs).where(eq(jobs.id, Number(jobId)));
      if (currJob) {
        await db
          .update(jobs)
          .set({ applicationsCount: (currJob.applicationsCount || 0) + 1 })
          .where(eq(jobs.id, Number(jobId)));
      }

      return NextResponse.json({ success: true, application: app });
    }

    // Otherwise, create new job
    const {
      companyName,
      title,
      industry,
      location,
      postcode,
      jobType,
      duration,
      startDate,
      workingHours,
      rateType,
      rateAmount,
      description,
      responsibilities,
      requiredSkills,
      requiredQualifications,
      ppeRequirements,
      inductionNotes,
    } = body;

    const [newJob] = await db
      .insert(jobs)
      .values({
        companyName: companyName || "Engineering Company",
        title: title || "Mechanical / Electrical Engineer",
        industry: industry || "Manufacturing",
        location: location || "United Kingdom",
        postcode: postcode || "UK",
        jobType: jobType || "Contract",
        duration: duration || "1 week",
        startDate: startDate || "Immediate",
        workingHours: workingHours || "07:00 - 19:00",
        rateType: rateType || "hourly",
        rateAmount: String(rateAmount || "35.00"),
        description: description || "Specialist engineering contractor required for maintenance works.",
        responsibilities: responsibilities || ["Diagnose equipment faults", "Ensure compliance with HSE"],
        requiredSkills: requiredSkills || ["Maintenance", "Problem Solving"],
        requiredQualifications: requiredQualifications || ["NVQ Level 3", "CCNSG"],
        ppeRequirements: ppeRequirements || "Standard PPE",
        inductionNotes: inductionNotes || "Site safety induction required upon arrival.",
        status: "Open",
      })
      .returning();

    return NextResponse.json({ success: true, job: newJob });
  } catch (error) {
    console.error("Error with job endpoint:", error);
    return NextResponse.json({ error: "Failed to process job request" }, { status: 500 });
  }
}
