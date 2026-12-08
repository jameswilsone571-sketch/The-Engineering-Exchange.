"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  MapPin,
  Clock,
  Briefcase,
  Award,
  Calendar,
  Lock,
  Star,
  CheckCircle2,
  FileText,
  DollarSign,
  AlertCircle,
  MessageSquare,
  HardHat,
  ChevronLeft,
  Building2,
  Share2,
} from "lucide-react";
import { BookingModal } from "./BookingModal";
import { RequestDocumentModal } from "./RequestDocumentModal";

interface EngineerProfileClientProps {
  engineer: any;
}

export function EngineerProfileClient({ engineer }: EngineerProfileClientProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [docModalOpen, setDocModalOpen] = useState(false);
  const [selectedDocTitle, setSelectedDocTitle] = useState("CCNSG Safety Passport");
  const [messageSent, setMessageSent] = useState(false);
  const [messageOpen, setMessageOpen] = useState(false);
  const [messageText, setMessageText] = useState("");

  const handleOpenDocRequest = (docTitle: string) => {
    setSelectedDocTitle(docTitle);
    setDocModalOpen(true);
  };

  // Generate sample 14-day calendar dates if not present
  const calendarDays = [
    { day: "Mon", date: "06 Apr", status: "booked", note: "British Steel Outage" },
    { day: "Tue", date: "07 Apr", status: "booked", note: "British Steel Outage" },
    { day: "Wed", date: "08 Apr", status: "booked", note: "British Steel Outage" },
    { day: "Thu", date: "09 Apr", status: "available", note: "Available for deployment" },
    { day: "Fri", date: "10 Apr", status: "available", note: "Available for deployment" },
    { day: "Sat", date: "11 Apr", status: "available", note: "Weekend rate applies" },
    { day: "Sun", date: "12 Apr", status: "unavailable", note: "Scheduled Rest Day" },
    { day: "Mon", date: "13 Apr", status: "available", note: "Available for deployment" },
    { day: "Tue", date: "14 Apr", status: "available", note: "Available for deployment" },
    { day: "Wed", date: "15 Apr", status: "available", note: "Available for deployment" },
    { day: "Thu", date: "16 Apr", status: "available", note: "Available for deployment" },
    { day: "Fri", date: "17 Apr", status: "available", note: "Available for deployment" },
    { day: "Sat", date: "18 Apr", status: "available", note: "Available" },
    { day: "Sun", date: "19 Apr", status: "unavailable", note: "Rest Day" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Back Link */}
      <div className="mb-6">
        <Link
          href="/engineers"
          className="inline-flex items-center gap-1.5 text-xs text-[#aeb3b7] hover:text-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Engineer Directory</span>
        </Link>
      </div>

      {/* Main Profile Header Card */}
      <div className="bg-[#17191b] border border-[#34383c] rounded-2xl overflow-hidden mb-8">
        
        {/* Banner Top */}
        <div className="h-32 sm:h-44 bg-gradient-to-r from-[#17191b] via-[#34383c]/50 to-[#541b20]/40 relative border-b border-[#34383c]/60">
          <div className="absolute inset-0 tech-grid-pattern opacity-40" />
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-[#101214]/80 text-[#d1d4d6] text-xs border border-[#34383c] font-mono">
              Member ID: EE-{1000 + engineer.id}
            </span>
          </div>
        </div>

        {/* Profile Info Bar */}
        <div className="p-6 sm:p-8 pt-0 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 -mt-16 sm:-mt-20 mb-6">
            
            {/* Avatar & Identifiers */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-5">
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-4 border-[#17191b] bg-[#101214] shadow-2xl flex-shrink-0">
                <Image
                  src={engineer.photoUrl || "https://images.pexels.com/photos/16552856/pexels-photo-16552856.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"}
                  alt={engineer.fullName}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="text-center sm:text-left space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-2 flex-wrap">
                  <h1 className="text-2xl sm:text-3xl font-black text-white font-heading">
                    {engineer.fullName}
                  </h1>
                  {engineer.verified && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-950/60 text-emerald-400 border border-emerald-600/40">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified Profile
                    </span>
                  )}
                </div>

                <p className="text-sm font-semibold text-amber-400">{engineer.profession}</p>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-[#aeb3b7] pt-1">
                  <span className="flex items-center gap-1 text-[#d1d4d6]">
                    <MapPin className="w-3.5 h-3.5 text-[#7b2529]" />
                    {engineer.location} ({engineer.travelRadiusMiles} mile radius)
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-[#d1d4d6]">
                    <Clock className="w-3.5 h-3.5 text-blue-400" />
                    {engineer.experienceYears} Years Experience
                  </span>
                  <span>•</span>
                  {engineer.rating && (
                    <span className="flex items-center gap-1 text-amber-400 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      {engineer.rating} ({engineer.reviewCount} reviews)
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="w-full sm:w-auto px-6 py-3 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md text-center"
              >
                Book This Engineer
              </button>

              <button
                type="button"
                onClick={() => handleOpenDocRequest("Full Qualifications Portfolio")}
                className="w-full sm:w-auto px-5 py-3 bg-[#101214] hover:bg-[#34383c] text-white text-xs font-semibold uppercase tracking-wider rounded-xl border border-[#34383c] transition-colors flex items-center justify-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                <span>Request Document Access</span>
              </button>

              <button
                type="button"
                onClick={() => setMessageOpen(true)}
                className="w-full sm:w-auto p-3 bg-[#101214] hover:bg-[#34383c] text-[#d1d4d6] hover:text-white rounded-xl border border-[#34383c] transition-colors"
                title="Send Message"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Quick Rates Banner */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-6 border-t border-[#34383c]/60 bg-[#101214]/40 p-4 rounded-xl">
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#aeb3b7]">Standard Rate</span>
              <span className="text-base sm:text-lg font-bold text-white font-mono">£{engineer.hourlyRate}/hr</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#aeb3b7]">12-Hour Shift</span>
              <span className="text-base sm:text-lg font-bold text-white font-mono">£{engineer.shiftRate}/shift</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#aeb3b7]">Emergency Call-Out</span>
              <span className="text-base sm:text-lg font-bold text-white font-mono">£{engineer.callOutRate || "60.00"}/hr</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#aeb3b7]">Weekend Shift</span>
              <span className="text-base sm:text-lg font-bold text-white font-mono">£{engineer.weekendRate || "48.00"}/hr</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider text-[#aeb3b7]">Current Status</span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 mt-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                {engineer.availabilityStatus || "Available"}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Profile Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Bio, Skills, Qualifications, Calendar, Reviews */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Section: Biography & Site Background */}
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white font-mono mb-3 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-[#7b2529]" />
              <span>Professional Summary & Industrial Background</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#d1d4d6] leading-relaxed mb-4">
              {engineer.bio}
            </p>
            
            {/* Industries Worked In */}
            {engineer.industries && engineer.industries.length > 0 && (
              <div className="pt-4 border-t border-[#34383c]/60">
                <h4 className="text-[11px] font-semibold uppercase tracking-wider text-[#aeb3b7] mb-2">
                  Key Industrial Sectors Experience
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {engineer.industries.map((ind: string, idx: number) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded bg-[#101214] text-xs text-[#d1d4d6] border border-[#34383c]"
                    >
                      {ind}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Section: Skills & Proficiencies */}
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white font-mono mb-4 flex items-center gap-2">
              <HardHat className="w-4 h-4 text-amber-400" />
              <span>Technical Skills & Capabilities</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(engineer.skills || []).map((skill: string, idx: number) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-2.5 rounded bg-[#101214] border border-[#34383c] text-xs text-[#d1d4d6]"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Availability Calendar Preview */}
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-400" />
                  <span>14-Day Live Availability Calendar</span>
                </h2>
                <p className="text-xs text-[#aeb3b7]">
                  Green = Available • Red = Booked on Outage • Grey = Rest Day
                </p>
              </div>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="flex items-center gap-1 text-emerald-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span> Available
                </span>
                <span className="flex items-center gap-1 text-red-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600"></span> Booked
                </span>
                <span className="flex items-center gap-1 text-slate-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-600"></span> Unavailable
                </span>
              </div>
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-2 sm:grid-cols-7 gap-2">
              {calendarDays.map((slot, idx) => {
                const isBooked = slot.status === "booked";
                const isAvail = slot.status === "available";
                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg border text-center transition-all ${
                      isAvail
                        ? "bg-emerald-950/20 border-emerald-600/40 text-emerald-300"
                        : isBooked
                        ? "bg-red-950/30 border-red-700/50 text-red-300"
                        : "bg-slate-900 border-slate-700/40 text-slate-400"
                    }`}
                  >
                    <span className="block text-[10px] uppercase font-mono">{slot.day}</span>
                    <span className="block text-xs font-bold text-white my-0.5">{slot.date}</span>
                    <span className="block text-[9px] truncate" title={slot.note}>
                      {isBooked ? "Booked" : isAvail ? "Available" : "Rest"}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-[#34383c]/60 flex items-center justify-between text-xs text-[#aeb3b7]">
              <span>Need specific shutdown dates?</span>
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="text-amber-400 hover:underline font-semibold"
              >
                Inquire or Book Selected Dates →
              </button>
            </div>
          </div>

          {/* Section: Reviews from UK Engineering Companies */}
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white font-mono mb-4 flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-400" />
              <span>Verified Plant Reviews ({engineer.reviewsList?.length || 2})</span>
            </h2>

            <div className="space-y-4">
              {(engineer.reviewsList && engineer.reviewsList.length > 0
                ? engineer.reviewsList
                : [
                    {
                      companyName: "British Steel Scunthorpe Works",
                      reviewerName: "Graham Hughes",
                      reviewerTitle: "Plant Maintenance Manager",
                      rating: "5.0",
                      jobContext: "Section Mill Planned Outage",
                      comment:
                        "Exceptional mechanical fitter. Handled heavy mill overhaul smoothly with zero incidents. Calibrated tools, prompt handover, highly recommended.",
                      reviewDate: "March 2026",
                    },
                    {
                      companyName: "Severn Power & Process Engineering",
                      reviewerName: "Rhiannon Davies",
                      reviewerTitle: "Shutdown Operations Lead",
                      rating: "4.8",
                      jobContext: "High-Pressure Hydraulic Valve Replacement",
                      comment:
                        "Punctual, fully equipped, and solved an emergency hydraulic drop swiftly on night shift. Solid engineer.",
                      reviewDate: "February 2026",
                    },
                  ]
              ).map((rev: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-[#101214] p-4 rounded-lg border border-[#34383c] space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-[#7b2529]" />
                        <h4 className="text-xs font-bold text-white">{rev.companyName}</h4>
                      </div>
                      <p className="text-[11px] text-[#aeb3b7]">
                        {rev.reviewerName} ({rev.reviewerTitle}) • {rev.reviewDate}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{rev.rating}</span>
                    </div>
                  </div>

                  <p className="text-xs text-[#d1d4d6] leading-relaxed italic">
                    "{rev.comment}"
                  </p>

                  <div className="text-[10px] text-slate-500 font-mono">
                    Verified Job: {rev.jobContext}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right 1 Column: Qualifications, Insurance, Document Access */}
        <div className="space-y-6">
          
          {/* Card: Qualifications Summary */}
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
              <Award className="w-4 h-4 text-emerald-400" />
              <span>Verified Qualifications</span>
            </h3>

            <div className="space-y-2.5">
              {(engineer.qualifications || []).map((qual: string, idx: number) => (
                <div
                  key={idx}
                  className="p-2.5 rounded bg-[#101214] border border-[#34383c] text-xs flex items-start gap-2 text-[#d1d4d6]"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <span>{qual}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-[#34383c]/60">
              <p className="text-[11px] text-[#aeb3b7] leading-relaxed">
                Credentials reviewed and verified by The Engineering Exchange compliance team.
              </p>
            </div>
          </div>

          {/* Card: Insurance & Cards */}
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-6 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#7b2529]" />
              <span>Insurance & Safety Passports</span>
            </h3>

            <div className="bg-[#101214] p-3 rounded border border-[#34383c] space-y-1.5 text-xs">
              <span className="text-[#aeb3b7] text-[10px] uppercase tracking-wider block">
                Public & Products Liability
              </span>
              <p className="font-semibold text-white">
                {engineer.insurancePolicy || "Hiscox UK — £5,000,000"}
              </p>
              <p className="text-[10px] text-emerald-400 font-mono">
                Policy Active & Current (Exp: {engineer.insuranceExpiry || "2026-11-30"})
              </p>
            </div>

            <div className="bg-[#101214] p-3 rounded border border-[#34383c] space-y-1.5 text-xs">
              <span className="text-[#aeb3b7] text-[10px] uppercase tracking-wider block">
                Site Safety Card
              </span>
              <p className="font-semibold text-white">
                {engineer.cscsCardNumber || "CCNSG Safety Passport Verified"}
              </p>
              <p className="text-[10px] text-emerald-400 font-mono">
                Valid for UK heavy industrial & power sites
              </p>
            </div>
          </div>

          {/* Card: Document Access & Privacy */}
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-white uppercase tracking-wider font-mono">
              <Lock className="w-4 h-4 text-amber-400" />
              <span>Restricted Documents</span>
            </div>

            <p className="text-xs text-[#aeb3b7] leading-relaxed">
              In accordance with contractor data privacy, full certificate PDFs and insurance certificates 
              can be viewed once requested and authorized.
            </p>

            <div className="space-y-2">
              {[
                "CCNSG Safety Passport (PDF)",
                "City & Guilds Certification (PDF)",
                "Liability Insurance Policy Document",
              ].map((docName, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded bg-[#101214] border border-[#34383c] text-xs"
                >
                  <span className="text-[#d1d4d6] truncate max-w-[160px]">{docName}</span>
                  <button
                    type="button"
                    onClick={() => handleOpenDocRequest(docName)}
                    className="text-[11px] font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                  >
                    <Lock className="w-3 h-3" />
                    <span>Request</span>
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => handleOpenDocRequest("Full Qualifications Portfolio")}
              className="w-full py-2.5 bg-[#34383c] hover:bg-[#454a50] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors"
            >
              Request Access to All Documents
            </button>
          </div>

        </div>

      </div>

      {/* Message Modal */}
      {messageOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#17191b] border border-[#34383c] rounded-xl max-w-md w-full p-6 text-white space-y-4">
            <h3 className="text-base font-bold text-white">
              Send Direct Message to {engineer.fullName}
            </h3>
            {messageSent ? (
              <div className="text-center py-4 space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <p className="text-xs text-[#d1d4d6]">Message sent! Contractor will respond via portal.</p>
                <button
                  onClick={() => {
                    setMessageOpen(false);
                    setMessageSent(false);
                  }}
                  className="px-4 py-1.5 bg-[#7b2529] text-xs rounded font-bold"
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <textarea
                  rows={4}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Inquire regarding availability, plant location, or scope of works..."
                  className="w-full bg-[#101214] border border-[#34383c] rounded p-2.5 text-xs text-white focus:outline-none"
                />
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setMessageOpen(false)}
                    className="px-3 py-1.5 text-xs text-[#aeb3b7]"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setMessageSent(true)}
                    className="px-4 py-1.5 bg-[#7b2529] hover:bg-[#922c31] text-xs font-bold rounded text-white"
                  >
                    Send Message
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Booking & Doc Modals */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        contractor={{
          id: engineer.id,
          fullName: engineer.fullName,
          profession: engineer.profession,
          hourlyRate: engineer.hourlyRate,
          shiftRate: engineer.shiftRate,
          location: engineer.location,
        }}
      />

      <RequestDocumentModal
        isOpen={docModalOpen}
        onClose={() => setDocModalOpen(false)}
        contractor={{
          id: engineer.id,
          fullName: engineer.fullName,
          profession: engineer.profession,
        }}
        documentTitle={selectedDocTitle}
      />

    </div>
  );
}
