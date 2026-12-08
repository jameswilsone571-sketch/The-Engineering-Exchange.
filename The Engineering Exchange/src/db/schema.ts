import { pgTable, text, serial, integer, timestamp, boolean, numeric, jsonb } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  role: text("role").notNull().default("contractor"), // 'contractor' | 'company' | 'admin'
  phone: text("phone"),
  avatarUrl: text("avatar_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const contractorProfiles = pgTable("contractor_profiles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }),
  fullName: text("full_name").notNull(),
  profession: text("profession").notNull(), // e.g. Mechanical Maintenance Engineer
  headline: text("headline").notNull(),
  bio: text("bio").notNull(),
  experienceYears: integer("experience_years").notNull().default(10),
  location: text("location").notNull(), // e.g. Sheffield, South Yorkshire
  postcode: text("postcode").notNull(),
  travelRadiusMiles: integer("travel_radius_miles").notNull().default(50),
  verified: boolean("verified").notNull().default(false),
  approvalStatus: text("approval_status").notNull().default("pending"), // 'pending' | 'approved' | 'rejected'
  hourlyRate: numeric("hourly_rate", { precision: 8, scale: 2 }).notNull().default("35.00"),
  shiftRate: numeric("shift_rate", { precision: 8, scale: 2 }).notNull().default("400.00"), // 12hr shift
  callOutRate: numeric("call_out_rate", { precision: 8, scale: 2 }).default("60.00"),
  weekendRate: numeric("weekend_rate", { precision: 8, scale: 2 }).default("48.00"),
  bankHolidayRate: numeric("bank_holiday_rate", { precision: 8, scale: 2 }).default("65.00"),
  industries: jsonb("industries").$type<string[]>().default([]),
  skills: jsonb("skills").$type<string[]>().default([]),
  qualifications: jsonb("qualifications").$type<string[]>().default([]),
  insurancePolicy: text("insurance_policy"),
  insuranceExpiry: text("insurance_expiry"),
  cscsCardNumber: text("cscs_card_number"),
  profileCompleteness: integer("profile_completeness").default(90),
  rating: numeric("rating", { precision: 3, scale: 1 }).default("4.9"),
  reviewCount: integer("review_count").default(12),
  availabilityStatus: text("availability_status").default("Available"), // 'Available' | 'Available from Monday' | 'Booked until Friday' | 'Unavailable'
  photoUrl: text("photo_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const companyProfiles = pgTable("company_profiles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id, { onDelete: "cascade" }),
  companyName: text("company_name").notNull(),
  industry: text("industry").notNull(), // e.g. Steelworks, Manufacturing
  location: text("location").notNull(),
  siteAddress: text("site_address").notNull(),
  contactPerson: text("contact_person").notNull(),
  contactPhone: text("contact_phone").notNull(),
  description: text("description"),
  verified: boolean("verified").notNull().default(true),
  logoUrl: text("logo_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const jobs = pgTable("jobs", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").references(() => companyProfiles.id, { onDelete: "cascade" }),
  companyName: text("company_name").notNull(),
  title: text("title").notNull(),
  industry: text("industry").notNull(),
  location: text("location").notNull(),
  postcode: text("postcode"),
  jobType: text("job_type").notNull().default("Contract"), // 'Contract' | 'Immediate' | 'Short-Term' | 'Shutdown'
  duration: text("duration").notNull(), // e.g. '3 days', '2 weeks', '1 month'
  startDate: text("start_date").notNull(), // e.g. 'Immediate', 'Next Monday'
  workingHours: text("working_hours").notNull().default("07:00 - 19:00 (12-hour shifts)"),
  rateType: text("rate_type").notNull().default("hourly"), // 'hourly' | 'daily' | 'shift'
  rateAmount: numeric("rate_amount", { precision: 8, scale: 2 }).notNull(),
  description: text("description").notNull(),
  responsibilities: jsonb("responsibilities").$type<string[]>().default([]),
  requiredSkills: jsonb("required_skills").$type<string[]>().default([]),
  requiredQualifications: jsonb("required_qualifications").$type<string[]>().default([]),
  ppeRequirements: text("ppe_requirements").default("Hard hat, high-vis jacket, steel toe cap boots with metatarsal protection, safety goggles, ear defenders"),
  inductionNotes: text("induction_notes").default("30-minute site safety induction required on day 1 at gate security before entry"),
  status: text("status").notNull().default("Open"), // 'Open' | 'Filled' | 'Expired'
  applicationsCount: integer("applications_count").default(0),
  deadline: text("deadline"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const jobApplications = pgTable("job_applications", {
  id: serial("id").primaryKey(),
  jobId: integer("job_id").references(() => jobs.id, { onDelete: "cascade" }),
  contractorId: integer("contractor_id").references(() => contractorProfiles.id, { onDelete: "cascade" }),
  contractorName: text("contractor_name").notNull(),
  coverNote: text("cover_note"),
  proposedRate: numeric("proposed_rate", { precision: 8, scale: 2 }).notNull(),
  status: text("status").notNull().default("Submitted"), // 'Submitted' | 'Under Review' | 'Accepted' | 'Declined'
  appliedAt: timestamp("applied_at").defaultNow().notNull(),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  companyId: integer("company_id").references(() => companyProfiles.id, { onDelete: "cascade" }),
  contractorId: integer("contractor_id").references(() => contractorProfiles.id, { onDelete: "cascade" }),
  companyName: text("company_name").notNull(),
  contractorName: text("contractor_name").notNull(),
  jobTitle: text("job_title").notNull(),
  siteAddress: text("site_address").notNull(),
  siteContactName: text("site_contact_name").notNull(),
  siteContactPhone: text("site_contact_phone").notNull(),
  startDate: text("start_date").notNull(),
  endDate: text("end_date").notNull(),
  workingHours: text("working_hours").notNull(),
  shiftDetails: text("shift_details"),
  agreedRate: numeric("agreed_rate", { precision: 8, scale: 2 }).notNull(),
  rateType: text("rate_type").notNull().default("hourly"),
  totalDays: integer("total_days").notNull().default(3),
  totalGrossAmount: numeric("total_gross_amount", { precision: 10, scale: 2 }).notNull(),
  companyPlatformFee: numeric("company_platform_fee", { precision: 8, scale: 2 }).notNull().default("150.00"), // £50/day x 3
  contractorServiceFee: numeric("contractor_service_fee", { precision: 8, scale: 2 }).notNull().default("25.00"), // £25 flat invoice fee
  siteRules: text("site_rules").default("Strict 10mph speed limit. Zero alcohol/drugs tolerance. Permit to work required before hot works."),
  inductionRequirements: text("induction_requirements").default("Passport to Safety / CCNSG, site safety video and access card signoff"),
  ppeRequirements: text("ppe_requirements").default("Hard hat, high-vis, safety glasses, cut-level 5 gloves, steel toecaps"),
  additionalInstructions: text("additional_instructions"),
  status: text("status").notNull().default("Confirmed"), // 'Pending Confirmation' | 'Confirmed' | 'In Progress' | 'Completed' | 'Cancelled'
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const availabilityRecords = pgTable("availability_records", {
  id: serial("id").primaryKey(),
  contractorId: integer("contractor_id").references(() => contractorProfiles.id, { onDelete: "cascade" }),
  date: text("date").notNull(), // 'YYYY-MM-DD'
  status: text("status").notNull().default("available"), // 'available' | 'booked' | 'unavailable'
  bookingReference: text("booking_reference"),
  note: text("note"),
});

export const timesheets = pgTable("timesheets", {
  id: serial("id").primaryKey(),
  bookingId: integer("booking_id").references(() => bookings.id, { onDelete: "cascade" }),
  contractorId: integer("contractor_id").references(() => contractorProfiles.id, { onDelete: "cascade" }),
  contractorName: text("contractor_name").notNull(),
  companyName: text("company_name").notNull(),
  jobReference: text("job_reference").notNull(),
  siteAddress: text("site_address").notNull(),
  workDate: text("work_date").notNull(),
  startTime: text("start_time").notNull(),
  finishTime: text("finish_time").notNull(),
  breakMinutes: integer("break_minutes").notNull().default(60),
  totalHours: numeric("total_hours", { precision: 5, scale: 2 }).notNull(),
  workDescription: text("work_description").notNull(),
  additionalNotes: text("additional_notes"),
  status: text("status").notNull().default("Submitted"), // 'Draft' | 'Submitted' | 'Awaiting Site Manager Approval' | 'Approved' | 'Rejected' | 'Ready for Invoicing'
  siteManagerName: text("site_manager_name"),
  siteManagerSignature: text("site_manager_signature"), // SVG path or data URI
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
  approvedAt: timestamp("approved_at"),
});

export const invoices = pgTable("invoices", {
  id: serial("id").primaryKey(),
  invoiceNumber: text("invoice_number").notNull().unique(),
  bookingId: integer("booking_id").references(() => bookings.id, { onDelete: "cascade" }),
  timesheetId: integer("timesheet_id").references(() => timesheets.id),
  companyName: text("company_name").notNull(),
  contractorName: text("contractor_name").notNull(),
  issueDate: text("issue_date").notNull(),
  dueDate: text("due_date").notNull(),
  grossAmount: numeric("gross_amount", { precision: 10, scale: 2 }).notNull(),
  companyHiringFee: numeric("company_hiring_fee", { precision: 8, scale: 2 }).notNull().default("150.00"), // £50/day
  contractorServiceFee: numeric("contractor_service_fee", { precision: 8, scale: 2 }).notNull().default("25.00"), // £25 fee
  contractorPayout: numeric("contractor_payout", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("Payment Received"), 
  // 'Invoice Created' | 'Invoice Sent' | 'Payment Awaited' | 'Payment Chased' | 'Payment Received' | 'Payment Held' | 'Payment Released' | 'Payment Disputed'
  holdingReleaseDate: text("holding_release_date"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const documents = pgTable("documents", {
  id: serial("id").primaryKey(),
  contractorId: integer("contractor_id").references(() => contractorProfiles.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  docType: text("doc_type").notNull(), // 'Engineering Qualification' | 'Training Certificate' | 'Insurance Document' | 'Professional Credential'
  fileName: text("file_name").notNull(),
  fileSize: text("file_size").notNull().default("1.8 MB"),
  expiryDate: text("expiry_date"),
  verificationStatus: text("verification_status").notNull().default("Verified"), // 'Uploaded' | 'Under Review' | 'Verified' | 'Expired'
  isRestricted: boolean("is_restricted").notNull().default(true),
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
});

export const documentAccessRequests = pgTable("document_access_requests", {
  id: serial("id").primaryKey(),
  documentId: integer("document_id").references(() => documents.id, { onDelete: "cascade" }),
  documentTitle: text("document_title").notNull(),
  contractorId: integer("contractor_id").references(() => contractorProfiles.id, { onDelete: "cascade" }),
  companyId: integer("company_id").references(() => companyProfiles.id, { onDelete: "cascade" }),
  companyName: text("company_name").notNull(),
  requesterName: text("requester_name").notNull(),
  reason: text("reason").notNull(),
  status: text("status").notNull().default("Access Requested"), // 'Access Requested' | 'Access Approved' | 'Access Declined'
  requestedAt: timestamp("requested_at").defaultNow().notNull(),
  respondedAt: timestamp("responded_at"),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  senderName: text("sender_name").notNull(),
  senderRole: text("sender_role").notNull(), // 'company' | 'contractor' | 'admin'
  receiverName: text("receiver_name").notNull(),
  subject: text("subject").notNull(),
  content: text("content").notNull(),
  bookingRef: text("booking_ref"),
  isRead: boolean("is_read").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  contractorId: integer("contractor_id").references(() => contractorProfiles.id, { onDelete: "cascade" }),
  companyName: text("company_name").notNull(),
  reviewerName: text("reviewer_name").notNull(),
  reviewerTitle: text("reviewer_title").notNull(),
  rating: numeric("rating", { precision: 2, scale: 1 }).notNull(),
  jobContext: text("job_context").notNull(),
  comment: text("comment").notNull(),
  reviewDate: text("review_date").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const contractorProfilesRelations = relations(contractorProfiles, ({ one, many }) => ({
  user: one(users, { fields: [contractorProfiles.userId], references: [users.id] }),
  applications: many(jobApplications),
  bookings: many(bookings),
  availability: many(availabilityRecords),
  timesheets: many(timesheets),
  documents: many(documents),
  reviews: many(reviews),
}));

export const companyProfilesRelations = relations(companyProfiles, ({ one, many }) => ({
  user: one(users, { fields: [companyProfiles.userId], references: [users.id] }),
  jobs: many(jobs),
  bookings: many(bookings),
}));
