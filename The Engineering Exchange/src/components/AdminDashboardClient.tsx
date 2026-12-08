"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  Users,
  Building2,
  Briefcase,
  FileCheck2,
  CreditCard,
  AlertCircle,
  CheckCircle2,
  X,
  Check,
  TrendingUp,
  Clock,
  Layers,
  Settings,
  DollarSign,
  Eye,
} from "lucide-react";

interface AdminDashboardClientProps {
  contractors: any[];
  companies: any[];
  jobs: any[];
  bookings: any[];
  timesheets: any[];
  invoices: any[];
  docRequests: any[];
}

export function AdminDashboardClient({
  contractors,
  companies,
  jobs,
  bookings,
  timesheets,
  invoices,
  docRequests,
}: AdminDashboardClientProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "contractors" | "approvals" | "bookings" | "finances" | "disputes"
  >("overview");

  const [contractorsList, setContractorsList] = useState(contractors);
  const [invoicesList, setInvoicesList] = useState(invoices);

  const handleApproveContractor = (id: number) => {
    setContractorsList((prev) =>
      prev.map((c) => (c.id === id ? { ...c, verified: true, approvalStatus: "approved" } : c))
    );
  };

  const handleReleasePayment = (id: number) => {
    setInvoicesList((prev) =>
      prev.map((inv) =>
        inv.id === id ? { ...inv, status: "Payment Released", notes: "Funds disbursed via Faster Payments." } : inv
      )
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Admin Header */}
      <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-[#7b2529] rounded-xl text-white">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white font-heading">
                The Engineering Exchange — Platform Control
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-red-950 text-red-400 border border-red-700/60 uppercase">
                Admin Console
              </span>
            </div>
            <p className="text-xs text-[#aeb3b7]">
              Compliance verification, contractor vetting, site bookings, and financial release gateway.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-lg bg-[#101214] text-xs text-emerald-400 border border-[#34383c] flex items-center gap-1.5 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            System Health: 99.98%
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-2 mb-8 border-b border-[#34383c]/60 text-xs">
        {[
          { id: "overview", label: "Dashboard Overview", icon: Layers },
          { id: "approvals", label: "Vetting & Approvals (3)", icon: FileCheck2 },
          { id: "contractors", label: "Contractors Directory", icon: Users },
          { id: "bookings", label: "Site Deployments", icon: Briefcase },
          { id: "finances", label: "Invoices & Escrow Holding", icon: CreditCard },
          { id: "disputes", label: "Dispute Resolution (0)", icon: AlertCircle },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? "bg-[#7b2529] text-white font-bold"
                  : "text-[#d1d4d6] hover:bg-[#17191b] hover:text-white"
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-8">
          {/* Statistics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { label: "Total Contractors", val: "1,452", change: "+14 this week", col: "text-white" },
              { label: "Total Companies", val: "486", change: "+6 this week", col: "text-white" },
              { label: "Active Jobs", val: "24", change: "4 outages live", col: "text-amber-400" },
              { label: "Monthly Bookings", val: "312", change: "£142k volume", col: "text-emerald-400" },
              { label: "In 7-Day Holding", val: "£18,450", change: "Release pending", col: "text-amber-400" },
            ].map((stat, idx) => (
              <div key={idx} className="bg-[#17191b] border border-[#34383c] rounded-xl p-4">
                <span className="text-[10px] uppercase tracking-wider text-[#aeb3b7] block">
                  {stat.label}
                </span>
                <span className={`text-2xl font-black font-mono block mt-1 ${stat.col}`}>
                  {stat.val}
                </span>
                <span className="text-[10px] text-[#aeb3b7] block mt-0.5">{stat.change}</span>
              </div>
            ))}
          </div>

          {/* Quick Action Alerts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-6 space-y-3">
              <h3 className="text-xs font-bold text-white uppercase font-mono tracking-wider flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-amber-400" />
                <span>Pending Profile & Credential Approvals</span>
              </h3>
              <p className="text-xs text-[#aeb3b7]">
                3 contractors submitted credentials requiring CCNSG / 18th edition qualification check.
              </p>
              <button
                onClick={() => setActiveTab("approvals")}
                className="px-4 py-2 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold rounded"
              >
                Review Approval Queue →
              </button>
            </div>

            <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-6 space-y-3">
              <h3 className="text-xs font-bold text-white uppercase font-mono tracking-wider flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-emerald-400" />
                <span>Weekly Invoicing & Platform Revenue</span>
              </h3>
              <p className="text-xs text-[#aeb3b7]">
                Platform fees accrued: £1,250 this week (£50/site/day + £25 processing fee).
              </p>
              <button
                onClick={() => setActiveTab("finances")}
                className="px-4 py-2 bg-[#34383c] hover:bg-[#454a50] text-white text-xs font-bold rounded border border-[#34383c]"
              >
                View Financial Ledger →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: VETTING & APPROVALS */}
      {activeTab === "approvals" && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white font-heading">
            Contractor Credential Verification Queue
          </h2>

          <div className="space-y-3">
            {contractorsList.map((c) => (
              <div
                key={c.id}
                className="bg-[#17191b] border border-[#34383c] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <strong className="text-white text-sm">{c.fullName}</strong>
                    <span className="text-amber-400 font-semibold">{c.profession}</span>
                    <span className="text-[#aeb3b7]">• {c.location}</span>
                  </div>
                  <p className="text-[#d1d4d6]">
                    Experience: {c.experienceYears} Years • Rates: £{c.hourlyRate}/hr (£{c.shiftRate}/shift)
                  </p>
                  <p className="text-[11px] text-emerald-400 font-mono">
                    Insurance: {c.insurancePolicy || "Verified £5M Liability"}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {c.verified ? (
                    <span className="px-3 py-1 bg-emerald-950 text-emerald-400 rounded-full font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Approved</span>
                    </span>
                  ) : (
                    <>
                      <button
                        onClick={() => handleApproveContractor(c.id)}
                        className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Approve Profile</span>
                      </button>
                      <button
                        className="px-3 py-1.5 bg-red-950 hover:bg-red-900 text-red-300 rounded border border-red-800"
                      >
                        Reject
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: CONTRACTORS */}
      {activeTab === "contractors" && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white font-heading">
            All Registered Contractors ({contractorsList.length})
          </h2>

          <div className="space-y-3">
            {contractorsList.map((c) => (
              <div
                key={c.id}
                className="bg-[#17191b] border border-[#34383c] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <strong className="text-white font-bold text-sm">{c.fullName}</strong>
                    <span className="text-amber-400">{c.profession}</span>
                  </div>
                  <p className="text-[#aeb3b7] mt-0.5">{c.location} • Status: {c.availabilityStatus}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-white font-bold">£{c.hourlyRate}/hr</span>
                  <Link
                    href={`/engineers/${c.id}`}
                    className="px-3 py-1 bg-[#101214] hover:bg-[#34383c] text-white rounded border border-[#34383c]"
                  >
                    View Card
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: BOOKINGS */}
      {activeTab === "bookings" && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white font-heading">
            Live Deployments & Work Orders ({bookings.length})
          </h2>

          <div className="space-y-3">
            {bookings.map((b) => (
              <div key={b.id} className="bg-[#17191b] border border-[#34383c] rounded-xl p-4 text-xs space-y-2">
                <div className="flex justify-between items-center">
                  <div>
                    <strong className="text-white text-sm">{b.jobTitle}</strong>
                    <p className="text-amber-400 font-semibold">{b.companyName} → {b.contractorName}</p>
                  </div>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold bg-amber-950 text-amber-400">
                    {b.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[#aeb3b7]">
                  <div>Dates: {b.startDate} to {b.endDate}</div>
                  <div>Shift: {b.workingHours}</div>
                  <div>Agreed Rate: £{b.agreedRate}/{b.rateType}</div>
                  <div>Company Fee: £{b.companyPlatformFee}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: FINANCES & HOLDING ESCROW */}
      {activeTab === "finances" && (
        <div className="space-y-4">
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-5 text-xs space-y-2">
            <h2 className="text-base font-bold text-white font-heading">
              Invoices & 7-Day Holding Funds Release
            </h2>
            <p className="text-[#aeb3b7]">
              Admins can inspect timesheet sign-offs and trigger payout release when the 7-day holding period expires without disputes.
            </p>
          </div>

          <div className="space-y-3">
            {invoicesList.map((inv) => (
              <div
                key={inv.id}
                className="bg-[#17191b] border border-[#34383c] rounded-xl p-5 space-y-3 text-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#34383c] pb-3">
                  <div>
                    <span className="font-mono text-amber-400 font-bold">{inv.invoiceNumber}</span>
                    <span className="text-white font-bold ml-2">{inv.companyName}</span>
                    <span className="text-[#aeb3b7] ml-2">→ {inv.contractorName}</span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                      inv.status === "Payment Released"
                        ? "bg-emerald-950 text-emerald-400"
                        : "bg-amber-950 text-amber-400"
                    }`}
                  >
                    {inv.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[#d1d4d6]">
                  <div>Gross: £{inv.grossAmount}</div>
                  <div>Platform Fee: £{inv.companyHiringFee}</div>
                  <div>Contractor Payout: £{inv.contractorPayout}</div>
                  <div>Holding Release Date: {inv.holdingReleaseDate || "Apr 07, 2026"}</div>
                </div>

                {inv.status === "Payment Held" && (
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => handleReleasePayment(inv.id)}
                      className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded text-xs flex items-center gap-1.5"
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>Manually Release Payout Now</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: DISPUTES */}
      {activeTab === "disputes" && (
        <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-8 text-center space-y-3 text-xs">
          <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
          <h3 className="text-base font-bold text-white">Zero Active Disputes</h3>
          <p className="text-[#aeb3b7] max-w-sm mx-auto">
            All current plant contracts and electronic sign-offs are operating in full compliance.
          </p>
        </div>
      )}

    </div>
  );
}
