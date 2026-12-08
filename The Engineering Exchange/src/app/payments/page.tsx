import { getInvoices } from "@/lib/data";
import { CreditCard, ShieldCheck, Clock, CheckCircle2, AlertCircle, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function PaymentsPage() {
  const invoicesList = await getInvoices();

  const statuses = [
    "Invoice Created",
    "Invoice Sent",
    "Payment Awaited",
    "Payment Chased",
    "Payment Received",
    "Payment Held",
    "Payment Released",
    "Payment Disputed",
  ];

  return (
    <div className="min-h-screen bg-[#101214] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#aeb3b7]">
            Financial Infrastructure
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-heading mt-0.5">
            Payment & Invoice Tracking Workflow
          </h1>
          <p className="text-xs sm:text-sm text-[#aeb3b7] mt-1">
            Transparent commercial terms with automated timesheet billing and structured issue-resolution holding periods.
          </p>
        </div>

        {/* Commercial Model Explanation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-5">
            <span className="text-[10px] uppercase tracking-wider text-[#aeb3b7] block">
              For Companies
            </span>
            <span className="text-2xl font-black text-white font-mono mt-1 block">£50 / day</span>
            <p className="text-xs text-[#aeb3b7] mt-1 leading-relaxed">
              Companies pay £50 per person per day for contractor deployments, covering compliance audits and digital timesheets.
            </p>
          </div>

          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-5">
            <span className="text-[10px] uppercase tracking-wider text-[#aeb3b7] block">
              For Contractors
            </span>
            <span className="text-2xl font-black text-emerald-400 font-mono mt-1 block">£25 / invoice</span>
            <p className="text-xs text-[#aeb3b7] mt-1 leading-relaxed">
              Flat £25 administrative service fee deducted per processed invoice. Zero listing fees during platform launch.
            </p>
          </div>

          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-5">
            <span className="text-[10px] uppercase tracking-wider text-[#aeb3b7] block">
              Future Membership
            </span>
            <span className="text-2xl font-black text-amber-400 font-mono mt-1 block">£10 / month</span>
            <p className="text-xs text-[#aeb3b7] mt-1 leading-relaxed">
              Planned future premium subscription feature for advanced priority job alerts and calendar automation.
            </p>
          </div>
        </div>

        {/* 8-Stage Lifecycle Visualization */}
        <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 sm:p-8 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
            Standard 8-Stage Payment Progression
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
            {statuses.map((s, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-lg border text-xs text-center ${
                  s === "Payment Held"
                    ? "bg-amber-950/40 border-amber-500/60 text-amber-300 font-bold"
                    : s === "Payment Released"
                    ? "bg-emerald-950/40 border-emerald-500/60 text-emerald-300 font-bold"
                    : "bg-[#101214] border-[#34383c] text-[#aeb3b7]"
                }`}
              >
                <span className="text-[10px] text-[#aeb3b7] block font-mono">0{idx + 1}</span>
                <span className="mt-0.5 block">{s}</span>
              </div>
            ))}
          </div>

          <div className="p-4 bg-[#101214] border border-[#34383c] rounded-xl text-xs text-[#aeb3b7] space-y-1">
            <div className="flex items-center gap-1.5 text-amber-400 font-semibold">
              <ShieldCheck className="w-4 h-4" />
              <span>7-Day Issue Resolution Holding Period</span>
            </div>
            <p>
              Once client payment is received, funds enter a 7-day holding window. This allows either party 
              to raise discrepancy flags regarding hours, site logs, or plant damage before funds are permanently disbursed.
            </p>
            <p className="text-[11px] text-[#aeb3b7]/70 pt-1 italic">
              * Note: Payment workflow concept subject to final payment-provider agreements and legal compliance.
            </p>
          </div>
        </div>

        {/* Invoices List */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-white font-heading">
            Live Platform Invoices & Disbursements
          </h3>

          <div className="space-y-3">
            {invoicesList.map((inv) => (
              <div
                key={inv.id}
                className="bg-[#17191b] border border-[#34383c] rounded-xl p-5 space-y-3 text-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#34383c] pb-3">
                  <div>
                    <span className="font-mono font-bold text-amber-400 text-sm">{inv.invoiceNumber}</span>
                    <span className="text-white font-bold ml-2">{inv.companyName}</span>
                    <span className="text-[#aeb3b7] ml-2">→ {inv.contractorName}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-amber-950 text-amber-300 border border-amber-600/40">
                    {inv.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[#d1d4d6]">
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Gross Amount</span>
                    <span className="font-mono font-bold text-white text-sm">£{inv.grossAmount}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Company Platform Fee</span>
                    <span className="font-mono text-white">£{inv.companyHiringFee}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Contractor Service Fee</span>
                    <span className="font-mono text-red-400">-£{inv.contractorServiceFee}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Contractor Payout</span>
                    <span className="font-mono font-bold text-emerald-400 text-sm">
                      £{inv.contractorPayout}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-[#34383c]/50 text-[11px] text-[#aeb3b7]">
                  <span>Holding Release Target: {inv.holdingReleaseDate || "Apr 07, 2026"}</span>
                  <span className="italic">{inv.notes}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
