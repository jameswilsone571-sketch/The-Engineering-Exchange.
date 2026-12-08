import { getBookings, getTimesheets, getInvoices, getAllJobs } from "@/lib/data";
import { CompanyDashboardClient } from "@/components/CompanyDashboardClient";

export const dynamic = "force-dynamic";

export default async function CompanyDashboardPage() {
  const [bookingsList, timesheetsList, invoicesList, jobsList] = await Promise.all([
    getBookings(),
    getTimesheets(),
    getInvoices(),
    getAllJobs(),
  ]);

  return (
    <div className="min-h-screen bg-[#101214] pb-16">
      <CompanyDashboardClient
        initialBookings={bookingsList}
        initialTimesheets={timesheetsList}
        initialInvoices={invoicesList}
        initialJobs={jobsList}
      />
    </div>
  );
}
