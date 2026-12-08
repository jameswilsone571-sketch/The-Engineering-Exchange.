import { NextResponse } from "next/server";
import { db } from "@/db";
import { users, contractorProfiles, availabilityRecords } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
  try {
    const data = await db.select().from(contractorProfiles);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch contractors" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      fullName,
      email,
      phone,
      location,
      postcode,
      profession,
      headline,
      bio,
      experienceYears,
      travelRadiusMiles,
      hourlyRate,
      shiftRate,
      callOutRate,
      weekendRate,
      bankHolidayRate,
      industries,
      skills,
      qualifications,
      insurancePolicy,
      cscsCardNumber,
      availabilityDates,
    } = body;

    // Check if user exists or create
    let userId: number | undefined;
    if (email) {
      const [existingUser] = await db.select().from(users).where(eq(users.email, email));
      if (existingUser) {
        userId = existingUser.id;
      } else {
        const [newUser] = await db
          .insert(users)
          .values({
            name: fullName || "New Contractor",
            email: email,
            role: "contractor",
            phone: phone || "",
          })
          .returning();
        userId = newUser.id;
      }
    }

    const [profile] = await db
      .insert(contractorProfiles)
      .values({
        userId,
        fullName: fullName || "Engineering Contractor",
        profession: profession || "Maintenance Engineer",
        headline: headline || "Experienced Industrial Engineer",
        bio: bio || "Qualified UK engineer available for contract and short-term industrial deployments.",
        experienceYears: Number(experienceYears) || 5,
        location: location || "United Kingdom",
        postcode: postcode || "UK",
        travelRadiusMiles: Number(travelRadiusMiles) || 50,
        verified: false,
        approvalStatus: "pending",
        hourlyRate: String(hourlyRate || "35.00"),
        shiftRate: String(shiftRate || "400.00"),
        callOutRate: String(callOutRate || "60.00"),
        weekendRate: String(weekendRate || "48.00"),
        bankHolidayRate: String(bankHolidayRate || "65.00"),
        industries: industries || ["Industrial Maintenance", "Manufacturing"],
        skills: skills || ["Preventative Maintenance", "Fault Finding"],
        qualifications: qualifications || ["City & Guilds", "CCNSG Safety Passport"],
        insurancePolicy: insurancePolicy || "Public Liability £5,000,000",
        cscsCardNumber: cscsCardNumber || "",
        profileCompleteness: 85,
        availabilityStatus: "Available",
      })
      .returning();

    // Populate initial availability
    if (availabilityDates && Array.isArray(availabilityDates)) {
      for (const d of availabilityDates) {
        await db.insert(availabilityRecords).values({
          contractorId: profile.id,
          date: d.date,
          status: d.status || "available",
          note: d.note || "Available for work",
        });
      }
    }

    return NextResponse.json({ success: true, profile });
  } catch (error) {
    console.error("Error creating contractor profile:", error);
    return NextResponse.json({ error: "Failed to create profile" }, { status: 500 });
  }
}
