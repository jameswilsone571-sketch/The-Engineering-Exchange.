import { getBookings, getTimesheets, getInvoices, getDocumentAccessRequests, getDocuments } from "@/lib/data";
import { ContractorDashboardClient } from "@/components/ContractorDashboardClient";

export const dynamic = "force-dynamic";

export default async function ContractorDashboardPage() {
  const [bookingsList, timesheetsList, invoicesList, docRequestsList, docsList] =
    await Promise.all([
      getBookings(),
      getTimesheets(),
      getInvoices(),
      getDocumentAccessRequests(),
      getDocuments(),
    ]);

  return (
    <div className="min-h-screen bg-[#101214] pb-16">
      <ContractorDashboardClient
        initialBookings={bookingsList}
        initialTimesheets={timesheetsList}
        initialInvoices={invoicesList}
        initialDocRequests={docRequestsList}
        initialDocs={docsList}
      />
    </div>
  );
}
