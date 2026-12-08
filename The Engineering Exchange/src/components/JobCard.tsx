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
  ArrowRight,
  HardHat,
} from "lucide-react";
import { ApplyJobModal } from "./ApplyJobModal";

export interface JobData {
  id: number;
  title: string;
  companyName: string;
  industry: string;
  location: string;
  jobType: string;
  duration: string;
  startDate: string;
  workingHours: string;
  rateType: string;
  rateAmount: string;
  description: string;
  requiredSkills: string[] | null;
  applicationsCount?: number | null;
  deadline?: string | null;
}

export function JobCard({ job }: { job: JobData }) {
  const [applyOpen, setApplyOpen] = useState(false);

  // Badge style
  const getTypeBadge = (type: string) => {
    switch (type) {
      case "Immediate":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-red-950/80 text-red-300 border border-red-700/60">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping"></span>
            Immediate Start
          </span>
        );
      case "Shutdown":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-amber-950/80 text-amber-300 border border-amber-700/60">
            Major Outage
          </span>
        );
      case "Short-Term":
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-blue-950/60 text-blue-300 border border-blue-800/40">
            Short-Term
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
            {type}
          </span>
        );
    }
  };

  return (
    <>
      <div className="bg-[#17191b] border border-[#34383c] hover:border-[#aeb3b7]/60 rounded-xl overflow-hidden transition-all duration-200 hover:shadow-xl flex flex-col justify-between group">
        <div>
          {/* Card Header */}
          <div className="p-5 border-b border-[#34383c]/60 bg-[#101214]/60">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  {getTypeBadge(job.jobType)}
                  <span className="text-[11px] px-2 py-0.5 rounded bg-[#22262a] text-[#aeb3b7] border border-[#34383c]">
                    {job.industry}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-amber-400 transition-colors font-heading">
                  {job.title}
                </h3>
                <div className="flex items-center gap-2 text-xs text-[#d1d4d6] mt-1">
                  <Building className="w-3.5 h-3.5 text-[#7b2529]" />
                  <span>{job.companyName}</span>
                </div>
              </div>

              {/* Pay display */}
              <div className="text-right flex-shrink-0">
                <span className="text-lg sm:text-xl font-bold text-white font-mono">
                  £{job.rateAmount}
                  <span className="text-xs text-[#aeb3b7] font-normal">
                    /{job.rateType === "shift" ? "shift" : "hr"}
                  </span>
                </span>
                <span className="block text-[10px] text-emerald-400 font-medium">
                  Direct B2B Payout
                </span>
              </div>
            </div>
          </div>

          {/* Key Specs */}
          <div className="p-5 space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs text-[#d1d4d6]">
              <div className="flex items-center gap-1.5 text-[#aeb3b7]">
                <MapPin className="w-3.5 h-3.5 text-[#7b2529]" />
                <span className="truncate">{job.location}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#aeb3b7]">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span>{job.duration}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#aeb3b7]">
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                <span>Start: {job.startDate}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#aeb3b7]">
                <HardHat className="w-3.5 h-3.5 text-amber-400" />
                <span className="truncate">{job.workingHours}</span>
              </div>
            </div>

            <p className="text-xs text-[#aeb3b7] line-clamp-2 leading-relaxed pt-1">
              {job.description}
            </p>

            {/* Skills */}
            {job.requiredSkills && job.requiredSkills.length > 0 && (
              <div className="flex flex-wrap gap-1 pt-1">
                {job.requiredSkills.slice(0, 3).map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] px-2 py-0.5 rounded bg-[#101214] text-[#d1d4d6] border border-[#34383c]"
                  >
                    {skill}
                  </span>
                ))}
                {job.requiredSkills.length > 3 && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#101214] text-[#aeb3b7]">
                    +{job.requiredSkills.length - 3}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="p-4 bg-[#101214] border-t border-[#34383c] flex items-center gap-2">
          <Link
            href={`/jobs/${job.id}`}
            className="flex-1 py-2 px-3 text-center text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] bg-[#17191b] hover:bg-[#34383c] hover:text-white rounded border border-[#34383c] transition-colors"
          >
            View Details
          </Link>
          <button
            type="button"
            onClick={() => setApplyOpen(true)}
            className="flex-1 py-2 px-3 text-center text-xs font-bold uppercase tracking-wider text-white bg-[#7b2529] hover:bg-[#922c31] rounded transition-colors shadow-sm"
          >
            Apply Now
          </button>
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
    </>
  );
}
