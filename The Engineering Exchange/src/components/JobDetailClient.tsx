"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  MapPin,
  Clock,
  Calendar,
  Building,
  CheckCircle2,
  HardHat,
  ChevronLeft,
  AlertCircle,
  FileCheck2,
  ShieldCheck,
  Share2,
} from "lucide-react";
import { ApplyJobModal } from "./ApplyJobModal";

interface JobDetailClientProps {
  job: any;
}

export function JobDetailClient({ job }: JobDetailClientProps) {
  const [applyOpen, setApplyOpen] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Back button */}
      <div className="mb-6">
        <Link
          href="/jobs"
          className="inline-flex items-center gap-1.5 text-xs text-[#aeb3b7] hover:text-white transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to All Opportunities</span>
        </Link>
      </div>

      {/* Main Spec Card */}
      <div className="bg-[#17191b] border border-[#34383c] rounded-2xl overflow-hidden mb-8">
        
        {/* Header */}
        <div className="p-6 sm:p-8 bg-[#101214] border-b border-[#34383c]">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span className="px-2.5 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-[#7b2529] text-white">
                  {job.jobType}
                </span>
                <span className="px-2.5 py-0.5 rounded text-xs bg-[#22262a] text-[#d1d4d6] border border-[#34383c]">
                  {job.industry}
                </span>
                <span className="text-xs text-[#aeb3b7]">Ref: JB-{1000 + job.id}</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-white font-heading">
                {job.title}
              </h1>

              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#d1d4d6] mt-2">
                <Building className="w-4 h-4 text-[#7b2529]" />
                <span className="font-semibold">{job.companyName}</span>
                <span>•</span>
                <MapPin className="w-4 h-4 text-[#7b2529]" />
                <span>{job.location}</span>
              </div>
            </div>

            <div className="text-left sm:text-right bg-[#17191b] p-4 rounded-xl border border-[#34383c] sm:border-0 sm:p-0 sm:bg-transparent">
              <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                £{job.rateAmount}
                <span className="text-xs text-[#aeb3b7] font-normal">
                  /{job.rateType === "shift" ? "shift" : "hr"}
                </span>
              </span>
              <p className="text-[11px] text-emerald-400 font-medium mt-0.5">
                Weekly B2B electronic payment
              </p>
              <button
                type="button"
                onClick={() => setApplyOpen(true)}
                className="mt-3 w-full sm:w-auto px-6 py-2.5 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors shadow-md"
              >
                Apply for Position
              </button>
            </div>
          </div>
        </div>

        {/* Key Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-[#101214]/40 border-b border-[#34383c] text-xs">
          <div>
            <span className="text-[10px] text-[#aeb3b7] uppercase tracking-wider block">Duration</span>
            <span className="font-bold text-white flex items-center gap-1 mt-0.5">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              {job.duration}
            </span>
          </div>

          <div>
            <span className="text-[10px] text-[#aeb3b7] uppercase tracking-wider block">Start Date</span>
            <span className="font-bold text-white flex items-center gap-1 mt-0.5">
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              {job.startDate}
            </span>
          </div>

          <div>
            <span className="text-[10px] text-[#aeb3b7] uppercase tracking-wider block">Working Hours</span>
            <span className="font-bold text-white flex items-center gap-1 mt-0.5">
              <HardHat className="w-3.5 h-3.5 text-amber-400" />
              {job.workingHours}
            </span>
          </div>

          <div>
            <span className="text-[10px] text-[#aeb3b7] uppercase tracking-wider block">Total Applicants</span>
            <span className="font-bold text-white mt-0.5 block">
              {job.applicationsCount || 0} Contractors Applied
            </span>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Description */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono mb-2">
              Role & Operational Context
            </h3>
            <p className="text-xs sm:text-sm text-[#d1d4d6] leading-relaxed">
              {job.description}
            </p>
          </div>

          {/* Responsibilities */}
          {job.responsibilities && job.responsibilities.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono mb-3">
                Key Site Responsibilities
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#d1d4d6]">
                {job.responsibilities.map((resp: string, idx: number) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7b2529] mt-2 flex-shrink-0"></span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Required Skills & Certifications */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#34383c]/60">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono mb-2.5">
                Required Technical Skills
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {(job.requiredSkills || []).map((sk: string, idx: number) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded bg-[#101214] text-xs text-[#d1d4d6] border border-[#34383c]"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white font-mono mb-2.5">
                Required Qualifications & Accreditations
              </h3>
              <div className="space-y-1.5 text-xs text-[#d1d4d6]">
                {(job.requiredQualifications || []).map((qual: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span>{qual}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Site Safety, Induction & PPE requirements */}
          <div className="bg-[#101214] p-5 rounded-xl border border-[#34383c] space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-mono flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Site Access, Induction & PPE Rules</span>
            </h3>
            
            <div className="text-xs space-y-2 text-[#d1d4d6]">
              <div>
                <strong className="text-white block text-[11px] uppercase tracking-wider">
                  Mandatory PPE:
                </strong>
                <p className="text-[#aeb3b7]">{job.ppeRequirements}</p>
              </div>

              <div>
                <strong className="text-white block text-[11px] uppercase tracking-wider">
                  Site Induction Protocol:
                </strong>
                <p className="text-[#aeb3b7]">{job.inductionNotes}</p>
              </div>
            </div>
          </div>

          {/* Apply CTA footer */}
          <div className="pt-6 border-t border-[#34383c] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs text-[#aeb3b7]">
                Application Deadline: {job.deadline || "Open until filled"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setApplyOpen(true)}
              className="w-full sm:w-auto px-8 py-3 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-lg"
            >
              Submit Application
            </button>
          </div>

        </div>

      </div>

      <ApplyJobModal
        isOpen={applyOpen}
        onClose={() => setApplyOpen(false)}
        job={{
          id: job.id,
          title: job.title,
          companyName: job.companyName,
          location: job.location,
          rateAmount: job.rateAmount,
          rateType: job.rateType,
        }}
      />
    </div>
  );
}
