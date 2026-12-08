"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar as CalendarIcon,
  Clock,
  Briefcase,
  FileText,
  CreditCard,
  Lock,
  CheckCircle2,
  AlertCircle,
  HardHat,
  ChevronRight,
  ShieldCheck,
  User,
  Settings,
  MessageSquare,
  Plus,
  Eye,
  PenTool,
  Check,
  X,
  Building2,
  DollarSign,
  TrendingUp,
} from "lucide-react";
import { DigitalSignatureModal } from "./DigitalSignatureModal";

interface ContractorDashboardClientProps {
  initialBookings: any[];
  initialTimesheets: any[];
  initialInvoices: any[];
  initialDocRequests: any[];
  initialDocs: any[];
}

export function ContractorDashboardClient({
  initialBookings,
  initialTimesheets,
  initialInvoices,
  initialDocRequests,
  initialDocs,
}: ContractorDashboardClientProps) {
  const [activeTab, setActiveTab] = useState<
    | "overview"
    | "calendar"
    | "bookings"
    | "timesheets"
    | "payments"
    | "documents"
    | "profile"
  >("overview");

  // Timesheets state
  const [timesheetsList, setTimesheetsList] = useState(initialTimesheets);
  const [newTimesheetOpen, setNewTimesheetOpen] = useState(false);
  const [tsWorkDate, setTsWorkDate] = useState(new Date().toISOString().slice(0, 10));
  const [tsStartTime, setTsStartTime] = useState("07:00");
  const [tsFinishTime, setTsFinishTime] = useState("19:00");
  const [tsBreak, setTsBreak] = useState(60);
  const [tsHours, setTsHours] = useState("11.00");
  const [tsDescription, setTsDescription] = useState(
    "Strip and overhaul main gear reducers on finishing stand. Replace spherical roller bearings and set backlashes."
  );
  const [tsCompany, setTsCompany] = useState("British Steel Scunthorpe Works");
  const [tsJobRef, setTsJobRef] = useState("JOB-BS-889");

  // Document requests state
  const [docRequests, setDocRequests] = useState(initialDocRequests);

  // Availability calendar state (dates for current month)
  const [calendarDates, setCalendarDates] = useState([
    { date: "2026-04-06", status: "booked", label: "British Steel Outage" },
    { date: "2026-04-07", status: "booked", label: "British Steel Outage" },
    { date: "2026-04-08", status: "booked", label: "British Steel Outage" },
    { date: "2026-04-09", status: "available", label: "Available" },
    { date: "2026-04-10", status: "available", label: "Available" },
    { date: "2026-04-11", status: "available", label: "Available (Weekend)" },
    { date: "2026-04-12", status: "unavailable", label: "Rest Day" },
    { date: "2026-04-13", status: "available", label: "Available" },
    { date: "2026-04-14", status: "available", label: "Available" },
    { date: "2026-04-15", status: "available", label: "Available" },
    { date: "2026-04-16", status: "available", label: "Available" },
    { date: "2026-04-17", status: "available", label: "Available" },
    { date: "2026-04-18", status: "available", label: "Available" },
    { date: "2026-04-19", status: "unavailable", label: "Rest Day" },
    { date: "2026-04-20", status: "available", label: "Available" },
    { date: "2026-04-21", status: "available", label: "Available" },
    { date: "2026-04-22", status: "available", label: "Available" },
    { date: "2026-04-23", status: "available", label: "Available" },
    { date: "2026-04-24", status: "available", label: "Available" },
    { date: "2026-04-25", status: "available", label: "Available" },
    { date: "2026-04-26", status: "unavailable", label: "Rest Day" },
  ]);

  const toggleDateStatus = (dateStr: string) => {
    setCalendarDates((prev) =>
      prev.map((item) => {
        if (item.date === dateStr) {
          const next =
            item.status === "available"
              ? "unavailable"
              : item.status === "unavailable"
              ? "available"
              : "available";
          return { ...item, status: next, label: next === "available" ? "Available" : "Unavailable" };
        }
        return item;
      })
    );
  };

  const handleDocAction = async (id: number, status: "Access Approved" | "Access Declined") => {
    try {
      await fetch("/api/document-requests", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      setDocRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r))
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateTimesheet = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/timesheets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contractorName: "David Mitchell",
          companyName: tsCompany,
          jobReference: tsJobRef,
          siteAddress: "Brigg Road Works, Gate 4 Hub, DN16 1XA",
          workDate: tsWorkDate,
          startTime: tsStartTime,
          finishTime: tsFinishTime,
          breakMinutes: Number(tsBreak),
          totalHours: tsHours,
          workDescription: tsDescription,
        }),
      });
      const data = await res.json();
      if (data.timesheet) {
        setTimesheetsList([data.timesheet, ...timesheetsList]);
      }
      setNewTimesheetOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Contractor Header Bar */}
      <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-5 sm:p-6 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-xl overflow-hidden border-2 border-[#7b2529] flex-shrink-0">
            <Image
              src="https://images.pexels.com/photos/16552856/pexels-photo-16552856.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
              alt="David Mitchell"
              fill
              className="object-cover"
            />
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-bold text-white font-heading">
                David Mitchell
              </h1>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-950/70 text-emerald-400 border border-emerald-600/40">
                <ShieldCheck className="w-3 h-3" />
                Verified Contractor
              </span>
              <span className="text-xs text-[#aeb3b7]">EE-1001</span>
            </div>
            <p className="text-xs text-amber-400">
              Mechanical Maintenance Engineer • Sheffield base (£35/hr)
            </p>
            <p className="text-[11px] text-[#aeb3b7] mt-0.5">
              Launch Period: Active Full Membership (£0/month) • Next Renewal: Free Tier
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setActiveTab("calendar")}
            className="px-3.5 py-2 bg-[#101214] hover:bg-[#34383c] text-white text-xs font-semibold rounded-lg border border-[#34383c] flex items-center gap-1.5"
          >
            <CalendarIcon className="w-3.5 h-3.5 text-emerald-400" />
            <span>Update Availability</span>
          </button>

          <button
            onClick={() => setNewTimesheetOpen(true)}
            className="px-4 py-2 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Submit Timesheet</span>
          </button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-2 mb-8 border-b border-[#34383c]/60 text-xs">
        {[
          { id: "overview", label: "Overview", icon: HardHat },
          { id: "calendar", label: "Availability Calendar", icon: CalendarIcon },
          { id: "bookings", label: "My Bookings", icon: Briefcase },
          { id: "timesheets", label: "Timesheets", icon: FileText },
          { id: "payments", label: "Payments & Invoices", icon: CreditCard },
          { id: "documents", label: "Documents & Permissions", icon: Lock },
          { id: "profile", label: "My Profile", icon: User },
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

      {/* =======================================================================
          TAB 1: OVERVIEW
         ======================================================================= */}
      {activeTab === "overview" && (
        <div className="space-y-8">
          
          {/* Key Metric Widgets */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-4">
              <span className="text-[10px] uppercase tracking-wider text-[#aeb3b7] block">
                Profile Completeness
              </span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-2xl font-black text-white font-mono">100%</span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              </div>
              <span className="text-[11px] text-emerald-400 mt-1 block">
                All Documents Verified
              </span>
            </div>

            <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-4">
              <span className="text-[10px] uppercase tracking-wider text-[#aeb3b7] block">
                Upcoming Shifts
              </span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-2xl font-black text-white font-mono">3 Days</span>
                <CalendarIcon className="w-4 h-4 text-amber-400" />
              </div>
              <span className="text-[11px] text-[#aeb3b7] mt-1 block">
                British Steel Outage
              </span>
            </div>

            <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-4">
              <span className="text-[10px] uppercase tracking-wider text-[#aeb3b7] block">
                Pending Timesheets
              </span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-2xl font-black text-amber-400 font-mono">1</span>
                <Clock className="w-4 h-4 text-amber-400" />
              </div>
              <span className="text-[11px] text-[#aeb3b7] mt-1 block">
                Awaiting Sign-Off
              </span>
            </div>

            <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-4">
              <span className="text-[10px] uppercase tracking-wider text-[#aeb3b7] block">
                Funds in 7-Day Holding
              </span>
              <div className="flex items-center justify-between mt-1">
                <span className="text-2xl font-black text-emerald-400 font-mono">£2,065</span>
                <CreditCard className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-[11px] text-[#aeb3b7] mt-1 block">
                Release scheduled Apr 07
              </span>
            </div>
          </div>

          {/* Quick Action Banner */}
          <div className="bg-gradient-to-r from-[#17191b] to-[#34383c]/60 border border-[#34383c] rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-[#7b2529] text-white rounded-xl">
                <Briefcase className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">4 New Outage Shifts Matching Your Skills</h3>
                <p className="text-xs text-[#aeb3b7]">
                  Continuous rolling mill and CNC breakdown opportunities in Yorkshire & Midlands.
                </p>
              </div>
            </div>
            <Link
              href="/jobs"
              className="px-5 py-2.5 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap"
            >
              Browse Contracts
            </Link>
          </div>

          {/* Current Bookings Snapshot */}
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
                Active & Upcoming Bookings
              </h3>
              <button
                onClick={() => setActiveTab("bookings")}
                className="text-xs text-[#7b2529] hover:underline"
              >
                View All →
              </button>
            </div>

            <div className="space-y-3">
              {initialBookings.slice(0, 2).map((b) => (
                <div
                  key={b.id}
                  className="bg-[#101214] border border-[#34383c] rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-500/20 text-amber-400 border border-amber-500/40">
                        {b.status}
                      </span>
                      <h4 className="font-bold text-white">{b.jobTitle}</h4>
                    </div>
                    <p className="text-[#aeb3b7] flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-[#7b2529]" />
                      <span>{b.companyName}</span>
                      <span>•</span>
                      <span>{b.siteAddress}</span>
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="font-mono font-bold text-white text-sm">
                      £{b.agreedRate}/{b.rateType === "shift" ? "shift" : "hr"}
                    </span>
                    <p className="text-[11px] text-[#aeb3b7]">
                      {b.startDate} to {b.endDate} ({b.totalDays} days)
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Document Access Requests Alert */}
          {docRequests.filter((r) => r.status === "Access Requested").length > 0 && (
            <div className="bg-[#17191b] border border-amber-600/40 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase font-mono">
                <AlertCircle className="w-4 h-4" />
                <span>Pending Client Access Requests</span>
              </div>
              <p className="text-xs text-[#d1d4d6]">
                A company has requested access to view your private insurance and safety credentials.
              </p>
              <div className="space-y-2">
                {docRequests
                  .filter((r) => r.status === "Access Requested")
                  .map((req) => (
                    <div
                      key={req.id}
                      className="bg-[#101214] p-3 rounded border border-[#34383c] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <span className="font-bold text-white">{req.companyName}</span> requested{" "}
                        <strong className="text-amber-400">{req.documentTitle}</strong>
                        <p className="text-[11px] text-[#aeb3b7] mt-0.5">Reason: {req.reason}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleDocAction(req.id, "Access Approved")}
                          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-semibold"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleDocAction(req.id, "Access Declined")}
                          className="px-3 py-1 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

        </div>
      )}

      {/* =======================================================================
          TAB 2: AVAILABILITY CALENDAR (Click to toggle)
         ======================================================================= */}
      {activeTab === "calendar" && (
        <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-white font-heading">
                Contractor Availability & Shift Calendar
              </h2>
              <p className="text-xs text-[#aeb3b7] mt-1">
                Click any date below to toggle between Available and Unavailable. Booked shifts are managed automatically.
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-3 h-3 rounded bg-emerald-600"></span> Available
              </span>
              <span className="flex items-center gap-1.5 text-red-400">
                <span className="w-3 h-3 rounded bg-red-600"></span> Booked
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-3 rounded bg-slate-700"></span> Unavailable
              </span>
            </div>
          </div>

          {/* Interactive Calendar Days Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-7 gap-3">
            {calendarDates.map((item, idx) => {
              const isAvail = item.status === "available";
              const isBooked = item.status === "booked";
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => !isBooked && toggleDateStatus(item.date)}
                  disabled={isBooked}
                  className={`p-4 rounded-xl border text-center transition-all ${
                    isAvail
                      ? "bg-emerald-950/30 border-emerald-500/50 hover:border-emerald-400 cursor-pointer"
                      : isBooked
                      ? "bg-red-950/40 border-red-700/60 cursor-not-allowed opacity-90"
                      : "bg-[#101214] border-[#34383c] hover:border-slate-500 cursor-pointer"
                  }`}
                >
                  <span className="block text-[11px] font-mono text-[#aeb3b7]">
                    {item.date}
                  </span>
                  <span className="block text-sm font-bold text-white mt-1">
                    {isBooked ? "Booked Outage" : isAvail ? "Available" : "Rest / Off"}
                  </span>
                  <span className="block text-[10px] text-[#aeb3b7] mt-1">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#34383c] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#aeb3b7]">
            <p>
              Changes are saved live to your marketplace profile and immediately reflected to hiring managers.
            </p>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-[#101214] border border-[#34383c] rounded text-[#d1d4d6]">
                Sync with Google Calendar (Planned)
              </span>
              <span className="px-3 py-1 bg-[#101214] border border-[#34383c] rounded text-[#d1d4d6]">
                Sync with Outlook (Planned)
              </span>
            </div>
          </div>
        </div>
      )}

      {/* =======================================================================
          TAB 3: MY BOOKINGS
         ======================================================================= */}
      {activeTab === "bookings" && (
        <div className="space-y-4">
          <h2 className="text-base font-bold text-white font-heading">
            Work Orders & Confirmed Bookings
          </h2>

          <div className="space-y-4">
            {initialBookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-[#17191b] border border-[#34383c] rounded-xl p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#34383c] pb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-amber-500/20 text-amber-400 border border-amber-500/40">
                        {booking.status}
                      </span>
                      <span className="text-xs text-[#aeb3b7]">Ref: BK-2026-00{booking.id}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{booking.jobTitle}</h3>
                    <p className="text-xs text-amber-400 font-semibold">{booking.companyName}</p>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="text-xl font-black text-white font-mono">
                      £{booking.agreedRate}
                      <span className="text-xs text-[#aeb3b7]">/{booking.rateType}</span>
                    </span>
                    <p className="text-xs text-emerald-400">
                      Est. Gross: £{booking.totalGrossAmount}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#d1d4d6]">
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase tracking-wider block">
                      Site Location
                    </span>
                    <span className="font-semibold">{booking.siteAddress}</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase tracking-wider block">
                      Site Contact & Phone
                    </span>
                    <span>{booking.siteContactName} ({booking.siteContactPhone})</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase tracking-wider block">
                      Shift Dates & Hours
                    </span>
                    <span>{booking.startDate} to {booking.endDate} • {booking.workingHours}</span>
                  </div>
                </div>

                <div className="bg-[#101214] p-3 rounded-lg border border-[#34383c] text-xs space-y-1">
                  <span className="font-bold text-[#d1d4d6] flex items-center gap-1">
                    <HardHat className="w-3.5 h-3.5 text-amber-400" />
                    <span>Site PPE & Induction:</span>
                  </span>
                  <p className="text-[#aeb3b7]">{booking.ppeRequirements}</p>
                  <p className="text-[#aeb3b7]">{booking.inductionRequirements}</p>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => {
                      setTsCompany(booking.companyName);
                      setTsJobRef(`JOB-${booking.id}`);
                      setNewTimesheetOpen(true);
                    }}
                    className="px-4 py-2 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded"
                  >
                    Submit Timesheet for this Job
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =======================================================================
          TAB 4: TIMESHEETS & SITE MANAGER SIGN-OFF
         ======================================================================= */}
      {activeTab === "timesheets" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white font-heading">
                Submitted Timesheets & Sign-Offs
              </h2>
              <p className="text-xs text-[#aeb3b7]">
                Mobile-first timesheets with electronic site manager authorization.
              </p>
            </div>
            <button
              onClick={() => setNewTimesheetOpen(true)}
              className="px-4 py-2 bg-[#7b2529] text-white text-xs font-bold rounded"
            >
              + New Timesheet
            </button>
          </div>

          <div className="space-y-4">
            {timesheetsList.map((ts) => (
              <div
                key={ts.id}
                className="bg-[#17191b] border border-[#34383c] rounded-xl p-5 space-y-3 text-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#34383c] pb-3">
                  <div>
                    <span className="font-bold text-white text-sm">{ts.companyName}</span>
                    <span className="text-[#aeb3b7] ml-2 font-mono">Ref: {ts.jobReference}</span>
                  </div>
                  <div className="flex items-center gap-2">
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
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[#d1d4d6]">
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Work Date</span>
                    <span className="font-bold">{ts.workDate}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Hours Logged</span>
                    <span className="font-bold text-amber-400">{ts.totalHours} hrs</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Shift Hours</span>
                    <span>{ts.startTime} - {ts.finishTime} (1 hr break)</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Site Manager Sign-Off</span>
                    <span className="text-emerald-400 font-semibold">
                      {ts.siteManagerName || "Awaiting signature"}
                    </span>
                  </div>
                </div>

                <div className="bg-[#101214] p-3 rounded border border-[#34383c]">
                  <strong className="text-white block mb-0.5">Work Done:</strong>
                  <p className="text-[#aeb3b7]">{ts.workDescription}</p>
                </div>

                {ts.siteManagerSignature && (
                  <div className="text-[11px] text-emerald-400 font-mono">
                    ✓ Verified Signature Stamp: {ts.siteManagerSignature}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =======================================================================
          TAB 5: PAYMENTS & INVOICING (7-day holding concept)
         ======================================================================= */}
      {activeTab === "payments" && (
        <div className="space-y-6">
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-6 space-y-4">
            <h2 className="text-base font-bold text-white font-heading">
              Commercial Payment & Invoicing Journey
            </h2>
            <p className="text-xs text-[#aeb3b7] leading-relaxed">
              Proposed payment workflow concept: When work is signed off, the platform generates the client invoice.
              Once client payment is received, funds enter a <strong>7-day holding period for issue resolution</strong> before 
              automatic release to your registered UK bank account (less the £25 platform service fee).
            </p>

            {/* Payment Lifecycle Steps */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
              {[
                { label: "1. Timesheet Approved", done: true },
                { label: "2. Client Payment Received", done: true },
                { label: "3. 7-Day Resolution Hold", done: true },
                { label: "4. Payout Disbursed", done: false },
              ].map((step, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg border text-center text-xs ${
                    step.done
                      ? "bg-emerald-950/20 border-emerald-500/40 text-emerald-300"
                      : "bg-[#101214] border-[#34383c] text-[#aeb3b7]"
                  }`}
                >
                  <span className="font-semibold block">{step.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
              Payment Invoices
            </h3>

            {initialInvoices.map((inv) => (
              <div
                key={inv.id}
                className="bg-[#17191b] border border-[#34383c] rounded-xl p-5 space-y-3 text-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#34383c] pb-3">
                  <div>
                    <span className="font-mono text-amber-400 font-bold">{inv.invoiceNumber}</span>
                    <span className="text-white font-bold ml-2">{inv.companyName}</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-amber-950 text-amber-300 border border-amber-600/40">
                    {inv.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[#d1d4d6]">
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Gross Amount</span>
                    <span className="font-mono font-bold text-white">£{inv.grossAmount}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Platform Service Fee</span>
                    <span className="font-mono text-red-400">-£{inv.contractorServiceFee}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Net Payout to You</span>
                    <span className="font-mono font-bold text-emerald-400 text-sm">
                      £{inv.contractorPayout}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[#aeb3b7] uppercase block">Hold Release Date</span>
                    <span className="font-semibold text-white">
                      {inv.holdingReleaseDate || "Apr 07, 2026"}
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-[#aeb3b7] italic">{inv.notes}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* =======================================================================
          TAB 6: DOCUMENTS & PERMISSIONS
         ======================================================================= */}
      {activeTab === "documents" && (
        <div className="space-y-6">
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-6 space-y-4">
            <h2 className="text-base font-bold text-white font-heading">
              Secure Document Vault & Access Permissions
            </h2>
            <p className="text-xs text-[#aeb3b7] leading-relaxed">
              Your sensitive engineering certifications and insurance policies are securely stored and encrypted. 
              Engineering companies must request your explicit permission before they can view restricted credential documents.
            </p>
          </div>

          {/* Client access requests */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
              Company Access Requests Audit Log
            </h3>

            {docRequests.map((req) => (
              <div
                key={req.id}
                className="bg-[#17191b] border border-[#34383c] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        req.status === "Access Approved"
                          ? "bg-emerald-950 text-emerald-400"
                          : req.status === "Access Declined"
                          ? "bg-red-950 text-red-400"
                          : "bg-amber-950 text-amber-400"
                      }`}
                    >
                      {req.status}
                    </span>
                    <strong className="text-white">{req.companyName}</strong>
                  </div>
                  <p className="text-[#d1d4d6] mt-1">
                    Document: <span className="text-amber-400">{req.documentTitle}</span>
                  </p>
                  <p className="text-[11px] text-[#aeb3b7]">Reason: {req.reason}</p>
                </div>

                {req.status === "Access Requested" && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDocAction(req.id, "Access Approved")}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-bold"
                    >
                      Approve Access
                    </button>
                    <button
                      onClick={() => handleDocAction(req.id, "Access Declined")}
                      className="px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded text-xs"
                    >
                      Decline
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Uploaded Documents List */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
              My Verified Credentials & Policies
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {initialDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-[#17191b] border border-[#34383c] rounded-xl p-4 space-y-2 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-white">{doc.title}</h4>
                      <p className="text-[11px] text-[#aeb3b7]">{doc.docType} • {doc.fileSize}</p>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-600/40">
                      {doc.verificationStatus}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono">
                    File: {doc.fileName} • Expires: {doc.expiryDate || "N/A"}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =======================================================================
          TAB 7: MY PROFILE
         ======================================================================= */}
      {activeTab === "profile" && (
        <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white font-heading">
              Contractor Public Profile Settings
            </h2>
            <Link
              href="/engineers/1"
              className="text-xs text-[#7b2529] hover:underline font-bold"
            >
              View Public Card →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#d1d4d6]">
            <div>
              <span className="text-[#aeb3b7] block text-[10px] uppercase">Full Name</span>
              <span className="font-bold text-white">David Mitchell</span>
            </div>
            <div>
              <span className="text-[#aeb3b7] block text-[10px] uppercase">Profession</span>
              <span className="font-bold text-amber-400">Mechanical Maintenance Engineer</span>
            </div>
            <div>
              <span className="text-[#aeb3b7] block text-[10px] uppercase">Base Location</span>
              <span>Sheffield, South Yorkshire (65 miles radius)</span>
            </div>
            <div>
              <span className="text-[#aeb3b7] block text-[10px] uppercase">Standard Rates</span>
              <span>£35.00/hr • £420.00/12h shift</span>
            </div>
          </div>
        </div>
      )}

      {/* Submit Timesheet Modal */}
      {newTimesheetOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl max-w-lg w-full p-6 text-white space-y-4">
            <div className="flex items-center justify-between border-b border-[#34383c] pb-3">
              <h3 className="text-base font-bold font-heading">Submit Shift Timesheet</h3>
              <button
                onClick={() => setNewTimesheetOpen(false)}
                className="text-[#aeb3b7] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTimesheet} className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] uppercase text-[#d1d4d6] mb-1">
                  Client / Site Name
                </label>
                <input
                  type="text"
                  required
                  value={tsCompany}
                  onChange={(e) => setTsCompany(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded p-2 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase text-[#d1d4d6] mb-1">
                    Work Date
                  </label>
                  <input
                    type="date"
                    required
                    value={tsWorkDate}
                    onChange={(e) => setTsWorkDate(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded p-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-[#d1d4d6] mb-1">
                    Job Reference
                  </label>
                  <input
                    type="text"
                    required
                    value={tsJobRef}
                    onChange={(e) => setTsJobRef(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded p-2 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] uppercase text-[#d1d4d6] mb-1">
                    Start Time
                  </label>
                  <input
                    type="time"
                    value={tsStartTime}
                    onChange={(e) => setTsStartTime(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded p-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-[#d1d4d6] mb-1">
                    Finish Time
                  </label>
                  <input
                    type="time"
                    value={tsFinishTime}
                    onChange={(e) => setTsFinishTime(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded p-2 text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase text-[#d1d4d6] mb-1">
                    Total Hours
                  </label>
                  <input
                    type="text"
                    value={tsHours}
                    onChange={(e) => setTsHours(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded p-2 text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase text-[#d1d4d6] mb-1">
                  Work Description & Maintenance Tasks
                </label>
                <textarea
                  rows={3}
                  required
                  value={tsDescription}
                  onChange={(e) => setTsDescription(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded p-2 text-white"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setNewTimesheetOpen(false)}
                  className="px-3 py-1.5 text-xs text-[#aeb3b7]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded"
                >
                  Send for Site Sign-Off
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
