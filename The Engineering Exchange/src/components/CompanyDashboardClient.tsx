"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  Users,
  Briefcase,
  FileText,
  CreditCard,
  Lock,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  HardHat,
  PenTool,
  AlertCircle,
  Calendar,
  X,
} from "lucide-react";
import { DigitalSignatureModal } from "./DigitalSignatureModal";
import { PostJobModal } from "./PostJobModal";

interface CompanyDashboardClientProps {
  initialBookings: any[];
  initialTimesheets: any[];
  initialInvoices: any[];
  initialJobs: any[];
}

export function CompanyDashboardClient({
  initialBookings,
  initialTimesheets,
  initialInvoices,
  initialJobs,
}: CompanyDashboardClientProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "timesheets" | "bookings" | "jobs" | "invoices"
  >("overview");

  const [timesheetsList, setTimesheetsList] = useState(initialTimesheets);
  const [selectedTimesheetForSign, setSelectedTimesheetForSign] = useState<any>(null);
  const [postJobOpen, setPostJobOpen] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Company Profile Header */}
      <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-[#101214] border border-[#34383c] flex items-center justify-center text-[#7b2529]">
            <Building2 className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white font-heading">
                British Steel Scunthorpe Works
              </h1>
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950 text-emerald-400 border border-emerald-600/40">
                Verified Plant Operator
              </span>
            </div>
            <p className="text-xs text-amber-400">
              Site Manager: Graham Hughes • Section Rolling Mill Division
            </p>
            <p className="text-[11px] text-[#aeb3b7]">
              Commercial Plan: £50/contractor/day platform fee on deployed shifts
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Link
            href="/engineers"
            className="px-4 py-2 bg-[#101214] hover:bg-[#34383c] text-white text-xs font-semibold rounded-lg border border-[#34383c] flex items-center gap-1.5"
          >
            <Search className="w-3.5 h-3.5 text-[#7b2529]" />
            <span>Search Engineers</span>
          </Link>

          <button
            onClick={() => setPostJobOpen(true)}
            className="px-4 py-2 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Post a Vacancy</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-2 mb-8 border-b border-[#34383c]/60 text-xs">
        {[
          { id: "overview", label: "Overview", icon: Building2 },
          { id: "timesheets", label: "Review & Sign Timesheets", icon: PenTool },
          { id: "bookings", label: "Active Bookings", icon: Users },
          { id: "jobs", label: "Plant Job Postings", icon: Briefcase },
          { id: "invoices", label: "Invoices & Billing", icon: CreditCard },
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
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-4">
              <span className="text-[10px] uppercase tracking-wider text-[#aeb3b7] block">
                Engineers on Site
              </span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-2xl font-black text-white font-mono">1</span>
                <HardHat className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-[11px] text-emerald-400 mt-1 block">
                David Mitchell (Active)
              </span>
            </div>

            <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-4">
              <span className="text-[10px] uppercase tracking-wider text-[#aeb3b7] block">
                Pending Timesheet Sign-Off
              </span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-2xl font-black text-amber-400 font-mono">1</span>
                <PenTool className="w-4 h-4 text-amber-400" />
              </div>
              <span className="text-[11px] text-amber-400 mt-1 block">
                Action Required
              </span>
            </div>

            <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-4">
              <span className="text-[10px] uppercase tracking-wider text-[#aeb3b7] block">
                Active Job Listings
              </span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-2xl font-black text-white font-mono">
                  {initialJobs.length}
                </span>
                <Briefcase className="w-4 h-4 text-blue-400" />
              </div>
              <span className="text-[11px] text-[#aeb3b7] mt-1 block">
                18 Applications Received
              </span>
            </div>

            <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-4">
              <span className="text-[10px] uppercase tracking-wider text-[#aeb3b7] block">
                Platform Fee Rate
              </span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-2xl font-black text-white font-mono">£50</span>
                <CreditCard className="w-4 h-4 text-slate-400" />
              </div>
              <span className="text-[11px] text-[#aeb3b7] mt-1 block">
                Per person per day
              </span>
            </div>
          </div>

          {/* Action Required: Timesheet Approval Banner */}
          <div className="bg-[#17191b] border border-amber-600/50 rounded-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-amber-500/20 text-amber-400 rounded-xl border border-amber-500/30">
                  <PenTool className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    Timesheet Awaiting Site Manager Sign-Off
                  </h3>
                  <p className="text-xs text-[#d1d4d6]">
                    David Mitchell submitted 11.00 hours for Monday shift on Section Mill hydraulics.
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  const target = timesheetsList.find(
                    (t) => t.status === "Awaiting Site Manager Approval"
                  );
                  if (target) setSelectedTimesheetForSign(target);
                  else setActiveTab("timesheets");
                }}
                className="px-5 py-2.5 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap shadow-md"
              >
                Sign Off Digitally
              </button>
            </div>
          </div>

          {/* Active Bookings summary */}
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
              On-Site Contractors & Deployments
            </h3>

            <div className="space-y-3">
              {initialBookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-[#101214] border border-[#34383c] rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-400">
                        {b.status}
                      </span>
                      <strong className="text-white text-sm">{b.contractorName}</strong>
                    </div>
                    <p className="text-[#aeb3b7] mt-0.5">{b.jobTitle}</p>
                    <p className="text-[11px] text-[#aeb3b7]">
                      {b.startDate} to {b.endDate} • {b.workingHours}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="font-mono text-white font-bold">
                      £{b.agreedRate}/{b.rateType}
                    </span>
                    <p className="text-[10px] text-[#aeb3b7]">
                      Platform Fee: £{b.companyPlatformFee}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: REVIEW & SIGN TIMESHEETS */}
      {activeTab === "timesheets" && (
        <div className="space-y-6">
          <div>
            <h2 className="text-base font-bold text-white font-heading">
              Contractor Shift Timesheets & Electronic Sign-Off
            </h2>
            <p className="text-xs text-[#aeb3b7] mt-0.5">
              Review hours, work description, and apply authorized digital site signature.
            </p>
          </div>

          <div className="space-y-4">
            {timesheetsList.map((ts) => (
              <div
                key={ts.id}
                className="bg-[#17191b] border border-[#34383c] rounded-xl p-5 space-y-3 text-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#34383c] pb-3">
                  <div>
                    <span className="font-bold text-white text-sm">{ts.contractorName}</span>
                    <span className="text-[#aeb3b7] ml-2 font-mono">Ref: {ts.jobReference}</span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded text-[11px] font-bold ${
                      ts.status === "Approved"
                        ? "bg-emerald-950 text-emerald-400 border border-emerald-600/40"
                        : "bg-amber-950 text-amber-400 border border-amber-600/40"
                    }`}
                  >
                    {ts.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[#d1d4d6]">
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Date Logged</span>
                    <span className="font-bold">{ts.workDate}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Total Hours</span>
                    <span className="font-bold text-amber-400 text-sm">{ts.totalHours} hrs</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Shift Schedule</span>
                    <span>{ts.startTime} - {ts.finishTime} (1 hr break)</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Sign-off Status</span>
                    <span className="text-emerald-400 font-semibold">
                      {ts.siteManagerSignature ? "Electronically Signed" : "Signature Required"}
                    </span>
                  </div>
                </div>

                <div className="bg-[#101214] p-3 rounded border border-[#34383c]">
                  <strong className="text-white block mb-0.5">Contractor Work Log:</strong>
                  <p className="text-[#aeb3b7] leading-relaxed">{ts.workDescription}</p>
                </div>

                {ts.siteManagerSignature ? (
                  <div className="p-2.5 bg-emerald-950/20 border border-emerald-600/30 rounded text-emerald-300 text-[11px] font-mono">
                    ✓ Verified Digital Signature: {ts.siteManagerSignature}
                  </div>
                ) : (
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => setSelectedTimesheetForSign(ts)}
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase tracking-wider text-xs rounded transition-colors flex items-center gap-1.5 shadow-md"
                    >
                      <PenTool className="w-3.5 h-3.5" />
                      <span>Review & Sign Electronically</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: BOOKINGS */}
      {activeTab === "bookings" && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white font-heading">Site Work Orders & Bookings</h2>
          <div className="space-y-3">
            {initialBookings.map((b) => (
              <div key={b.id} className="bg-[#17191b] border border-[#34383c] rounded-xl p-5 space-y-3 text-xs">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-base font-bold text-white">{b.jobTitle}</h3>
                    <p className="text-amber-400 font-semibold">Contractor: {b.contractorName}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-amber-500/20 text-amber-400">
                    {b.status}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[#d1d4d6]">
                  <div>Dates: {b.startDate} to {b.endDate}</div>
                  <div>Agreed Rate: £{b.agreedRate}/{b.rateType}</div>
                  <div>Site Fee: £{b.companyPlatformFee} (£50/day)</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: JOBS */}
      {activeTab === "jobs" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white font-heading">Active Site Job Listings</h2>
            <button
              onClick={() => setPostJobOpen(true)}
              className="px-4 py-2 bg-[#7b2529] text-white text-xs font-bold rounded"
            >
              + Post New Vacancy
            </button>
          </div>

          <div className="space-y-3">
            {initialJobs.map((j) => (
              <div key={j.id} className="bg-[#17191b] border border-[#34383c] rounded-xl p-5 space-y-2 text-xs">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-base font-bold text-white">{j.title}</h3>
                    <p className="text-[#aeb3b7]">{j.location} • {j.duration} • £{j.rateAmount}/{j.rateType}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-400">
                    {j.status} ({j.applicationsCount || 0} applied)
                  </span>
                </div>
                <p className="text-[#d1d4d6]">{j.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: INVOICES & BILLING */}
      {activeTab === "invoices" && (
        <div className="space-y-4">
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-6 text-xs space-y-3">
            <h2 className="text-base font-bold text-white font-heading">
              Company Invoices & Transparent Marketplace Fees
            </h2>
            <p className="text-[#aeb3b7]">
              Commercial terms: Companies pay <strong>£50 per person per day</strong> platform fee for hiring 
              engineers through The Engineering Exchange. Invoices are issued upon signed timesheet approval.
            </p>
          </div>

          <div className="space-y-3">
            {initialInvoices.map((inv) => (
              <div key={inv.id} className="bg-[#17191b] border border-[#34383c] rounded-xl p-5 space-y-2 text-xs">
                <div className="flex justify-between items-center border-b border-[#34383c] pb-2">
                  <span className="font-mono font-bold text-amber-400">{inv.invoiceNumber}</span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-amber-950 text-amber-300">
                    {inv.status}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[#d1d4d6]">
                  <div>Contractor: <strong>{inv.contractorName}</strong></div>
                  <div>Contractor Pay: <strong>£{inv.contractorPayout}</strong></div>
                  <div>Platform Fee: <strong>£{inv.companyHiringFee}</strong></div>
                  <div>Total Invoiced: <strong className="text-amber-400">£{inv.grossAmount}</strong></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Digital Signature Modal */}
      {selectedTimesheetForSign && (
        <DigitalSignatureModal
          isOpen={!!selectedTimesheetForSign}
          onClose={() => setSelectedTimesheetForSign(null)}
          timesheet={selectedTimesheetForSign}
          onSuccess={() => {
            setTimesheetsList((prev) =>
              prev.map((t) =>
                t.id === selectedTimesheetForSign.id
                  ? {
                      ...t,
                      status: "Approved",
                      siteManagerSignature: "Graham Hughes (Digitally Signed via Site Tablet)",
                    }
                  : t
              )
            );
          }}
        />
      )}

      <PostJobModal
        isOpen={postJobOpen}
        onClose={() => setPostJobOpen(false)}
      />

    </div>
  );
}
