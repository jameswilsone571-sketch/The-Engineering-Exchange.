import { db } from "@/db";
import {
  contractorProfiles,
  companyProfiles,
  jobs,
  bookings,
  timesheets,
  invoices,
  documents,
  documentAccessRequests,
  availabilityRecords,
  reviews,
} from "@/db/schema";
import { eq, desc, ilike, and, or, sql } from "drizzle-orm";

export async function getFeaturedEngineers() {
  try {
    return await db
      .select()
      .from(contractorProfiles)
      .where(eq(contractorProfiles.approvalStatus, "approved"))
      .orderBy(desc(contractorProfiles.rating))
      .limit(6);
  } catch (error) {
    console.error("Error fetching featured engineers:", error);
    return [];
  }
}

export async function getAllEngineers(filter?: {
  skill?: string;
  industry?: string;
  location?: string;
  availability?: string;
  maxHourlyRate?: number;
  minExperience?: number;
  verifiedOnly?: boolean;
}) {
  try {
    const list = await db
      .select()
      .from(contractorProfiles)
      .where(eq(contractorProfiles.approvalStatus, "approved"))
      .orderBy(desc(contractorProfiles.rating));

    return list.filter((eng) => {
      if (filter?.skill && filter.skill.trim()) {
        const s = filter.skill.toLowerCase();
        const skillMatch = (eng.skills as string[])?.some((sk) => sk.toLowerCase().includes(s));
        const profMatch = eng.profession.toLowerCase().includes(s);
        const nameMatch = eng.fullName.toLowerCase().includes(s);
        if (!skillMatch && !profMatch && !nameMatch) return false;
      }
      if (filter?.industry && filter.industry !== "All" && filter.industry.trim()) {
        const ind = filter.industry.toLowerCase();
        const indMatch = (eng.industries as string[])?.some((item) => item.toLowerCase().includes(ind));
        if (!indMatch) return false;
      }
      if (filter?.location && filter.location.trim()) {
        const loc = filter.location.toLowerCase();
        const locMatch = eng.location.toLowerCase().includes(loc) || eng.postcode.toLowerCase().includes(loc);
        if (!locMatch) return false;
      }
      if (filter?.availability && filter.availability !== "All" && filter.availability.trim()) {
        if (!eng.availabilityStatus?.toLowerCase().includes(filter.availability.toLowerCase())) {
          return false;
        }
      }
      if (filter?.maxHourlyRate && Number(eng.hourlyRate) > filter.maxHourlyRate) {
        return false;
      }
      if (filter?.minExperience && eng.experienceYears < filter.minExperience) {
        return false;
      }
      if (filter?.verifiedOnly && !eng.verified) {
        return false;
      }
      return true;
    });
  } catch (error) {
    console.error("Error fetching engineers:", error);
    return [];
  }
}

export async function getEngineerById(id: number) {
  try {
    const [eng] = await db
      .select()
      .from(contractorProfiles)
      .where(eq(contractorProfiles.id, id));
    if (!eng) return null;

    const engReviews = await db
      .select()
      .from(reviews)
      .where(eq(reviews.contractorId, id))
      .orderBy(desc(reviews.createdAt));

    const engDocs = await db
      .select()
      .from(documents)
      .where(eq(documents.contractorId, id));

    const engAvailability = await db
      .select()
      .from(availabilityRecords)
      .where(eq(availabilityRecords.contractorId, id));

    return {
      ...eng,
      reviewsList: engReviews,
      documentsList: engDocs,
      availabilityList: engAvailability,
    };
  } catch (error) {
    console.error("Error fetching engineer by id:", error);
    return null;
  }
}

export async function getFeaturedJobs() {
  try {
    return await db
      .select()
      .from(jobs)
      .where(eq(jobs.status, "Open"))
      .orderBy(desc(jobs.createdAt))
      .limit(6);
  } catch (error) {
    console.error("Error fetching featured jobs:", error);
    return [];
  }
}

export async function getAllJobs(filter?: {
  keyword?: string;
  industry?: string;
  location?: string;
  jobType?: string;
}) {
  try {
    const list = await db
      .select()
      .from(jobs)
      .where(eq(jobs.status, "Open"))
      .orderBy(desc(jobs.createdAt));

    return list.filter((job) => {
      if (filter?.keyword && filter.keyword.trim()) {
        const kw = filter.keyword.toLowerCase();
        const titleMatch = job.title.toLowerCase().includes(kw);
        const descMatch = job.description.toLowerCase().includes(kw);
        const skillsMatch = (job.requiredSkills as string[])?.some((sk) => sk.toLowerCase().includes(kw));
        if (!titleMatch && !descMatch && !skillsMatch) return false;
      }
      if (filter?.industry && filter.industry !== "All" && filter.industry.trim()) {
        if (!job.industry.toLowerCase().includes(filter.industry.toLowerCase())) return false;
      }
      if (filter?.location && filter.location.trim()) {
        if (!job.location.toLowerCase().includes(filter.location.toLowerCase())) return false;
      }
      if (filter?.jobType && filter.jobType !== "All" && filter.jobType.trim()) {
        if (!job.jobType.toLowerCase().includes(filter.jobType.toLowerCase())) return false;
      }
      return true;
    });
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return [];
  }
}

export async function getJobById(id: number) {
  try {
    const [job] = await db.select().from(jobs).where(eq(jobs.id, id));
    return job || null;
  } catch (error) {
    console.error("Error fetching job by id:", error);
    return null;
  }
}

export async function getBookings() {
  try {
    return await db.select().from(bookings).orderBy(desc(bookings.createdAt));
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return [];
  }
}

export async function getTimesheets() {
  try {
    return await db.select().from(timesheets).orderBy(desc(timesheets.submittedAt));
  } catch (error) {
    console.error("Error fetching timesheets:", error);
    return [];
  }
}

export async function getInvoices() {
  try {
    return await db.select().from(invoices).orderBy(desc(invoices.createdAt));
  } catch (error) {
    console.error("Error fetching invoices:", error);
    return [];
  }
}

export async function getDocumentAccessRequests() {
  try {
    return await db.select().from(documentAccessRequests).orderBy(desc(documentAccessRequests.requestedAt));
  } catch (error) {
    console.error("Error fetching doc requests:", error);
    return [];
  }
}

export async function getDocuments() {
  try {
    return await db.select().from(documents).orderBy(desc(documents.uploadedAt));
  } catch (error) {
    console.error("Error fetching documents:", error);
    return [];
  }
}
