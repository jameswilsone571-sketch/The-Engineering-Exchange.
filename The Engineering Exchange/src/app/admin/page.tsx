import {
  getAllEngineers,
  getAllJobs,
  getBookings,
  getTimesheets,
  getInvoices,
  getDocumentAccessRequests,
} from "@/lib/data";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";
import { db } from "@/db";
import { companyProfiles } from "@/db/schema";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [contractors, companies, jobs, bookings, timesheets, invoices, docRequests] =
    await Promise.all([
      getAllEngineers(),
      db.select().from(companyProfiles),
      getAllJobs(),
      getBookings(),
      getTimesheets(),
      getInvoices(),
      getDocumentAccessRequests(),
    ]);

  return (
    <div className="min-h-screen bg-[#101214] pb-16">
      <AdminDashboardClient
        contractors={contractors}
        companies={companies}
        jobs={jobs}
        bookings={bookings}
        timesheets={timesheets}
        invoices={invoices}
        docRequests={docRequests}
      />
    </div>
  );
}
