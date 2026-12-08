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
  ChevronRight,
  Calendar,
  Lock,
  Star,
  Compass,
} from "lucide-react";
import { BookingModal } from "./BookingModal";
import { RequestDocumentModal } from "./RequestDocumentModal";

export interface EngineerData {
  id: number;
  fullName: string;
  profession: string;
  headline: string;
  bio: string;
  experienceYears: number;
  location: string;
  postcode: string;
  travelRadiusMiles: number;
  verified: boolean;
  hourlyRate: string;
  shiftRate: string;
  callOutRate?: string | null;
  industries: string[] | null;
  skills: string[] | null;
  qualifications: string[] | null;
  insurancePolicy?: string | null;
  rating?: string | null;
  reviewCount?: number | null;
  availabilityStatus?: string | null;
  photoUrl?: string | null;
}

export function EngineerCard({
  engineer,
  compact = false,
}: {
  engineer: EngineerData;
  compact?: boolean;
}) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [docModalOpen, setDocModalOpen] = useState(false);

  // Availability badge color
  const getAvailabilityBadge = (status?: string | null) => {
    const s = status || "Available";
    if (s.toLowerCase().includes("available from")) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-400 border border-amber-500/30">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
          {s}
        </span>
      );
    }
    if (s.toLowerCase().includes("booked") || s.toLowerCase().includes("unavailable")) {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-500/20 text-slate-300 border border-slate-500/30">
          <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
          {s}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
        Available Now
      </span>
    );
  };

  return (
    <>
      <div className="bg-[#17191b] border border-[#34383c] hover:border-[#aeb3b7]/60 rounded-xl overflow-hidden transition-all duration-200 hover:shadow-xl flex flex-col justify-between group">
        <div>
          {/* Top header bar */}
          <div className="p-4 sm:p-5 border-b border-[#34383c]/60 flex items-start justify-between gap-3 bg-[#101214]/60">
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#34383c] flex-shrink-0 group-hover:border-[#7b2529] transition-colors">
                <Image
                  src={engineer.photoUrl || "https://images.pexels.com/photos/16552856/pexels-photo-16552856.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"}
                  alt={engineer.fullName}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h3 className="text-base font-bold text-white group-hover:text-[#d1d4d6] transition-colors font-heading">
                    {engineer.fullName}
                  </h3>
                  {engineer.verified && (
                    <span
                      title="Verified Identity & Qualifications"
                      className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-950/60 text-emerald-400 border border-emerald-600/40"
                    >
                      <ShieldCheck className="w-3 h-3" />
                      Verified
                    </span>
                  )}
                </div>
                <p className="text-xs font-medium text-amber-400">
                  {engineer.profession}
                </p>
                <div className="flex items-center gap-1 text-[11px] text-[#aeb3b7] mt-0.5">
                  <MapPin className="w-3 h-3 text-[#7b2529]" />
                  <span>{engineer.location}</span>
                  <span className="text-slate-600">•</span>
                  <span>{engineer.travelRadiusMiles}m radius</span>
                </div>
              </div>
            </div>

            <div className="text-right flex flex-col items-end">
              <span className="text-lg font-bold text-white font-mono">
                £{engineer.hourlyRate}
                <span className="text-xs text-[#aeb3b7] font-normal">/hr</span>
              </span>
              <span className="text-[10px] text-[#aeb3b7] font-mono">
                £{engineer.shiftRate}/12h shift
              </span>
              <div className="mt-1">{getAvailabilityBadge(engineer.availabilityStatus)}</div>
            </div>
          </div>

          {/* Body content */}
          <div className="p-4 sm:p-5 space-y-3">
            {/* Experience and Rating */}
            <div className="flex items-center justify-between text-xs text-[#d1d4d6] py-1 border-b border-[#34383c]/40">
              <span className="flex items-center gap-1 text-[#aeb3b7]">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <strong className="text-white">{engineer.experienceYears} Years</strong> Experience
              </span>
              {engineer.rating && (
                <span className="flex items-center gap-1 text-amber-400 font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{engineer.rating}</span>
                  <span className="text-[#aeb3b7] text-[10px]">({engineer.reviewCount} reviews)</span>
                </span>
              )}
            </div>

            {/* Headline / Summary */}
            <p className="text-xs text-[#d1d4d6] line-clamp-2 leading-relaxed">
              {engineer.headline}
            </p>

            {/* Industries */}
            {engineer.industries && engineer.industries.length > 0 && (
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#aeb3b7] block mb-1">
                  Primary Industries
                </span>
                <div className="flex flex-wrap gap-1">
                  {engineer.industries.slice(0, 3).map((ind, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-0.5 rounded bg-[#101214] text-[#d1d4d6] border border-[#34383c]"
                    >
                      {ind}
                    </span>
                  ))}
                  {engineer.industries.length > 3 && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#101214] text-[#aeb3b7] border border-[#34383c]">
                      +{engineer.industries.length - 3}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Key Skills */}
            {engineer.skills && engineer.skills.length > 0 && (
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#aeb3b7] block mb-1">
                  Core Skills
                </span>
                <div className="flex flex-wrap gap-1">
                  {engineer.skills.slice(0, 3).map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-0.5 rounded bg-[#22262a] text-[#aeb3b7] border border-[#34383c]/50"
                    >
                      {skill}
                    </span>
                  ))}
                  {engineer.skills.length > 3 && (
                    <span className="text-[10px] px-1 py-0.5 text-[#aeb3b7]">
                      +{engineer.skills.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Verified Qualifications Indicator */}
            <div className="pt-2 border-t border-[#34383c]/40 flex items-center justify-between text-[11px] text-[#aeb3b7]">
              <span className="flex items-center gap-1 text-emerald-400">
                <Award className="w-3.5 h-3.5" />
                <span>Qualifications Verified</span>
              </span>
              <button
                type="button"
                onClick={() => setDocModalOpen(true)}
                className="text-[11px] text-[#aeb3b7] hover:text-white flex items-center gap-1 hover:underline"
              >
                <Lock className="w-3 h-3 text-amber-400" />
                <span>Request Access</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#101214] border-t border-[#34383c] flex items-center gap-2">
          <Link
            href={`/engineers/${engineer.id}`}
            className="flex-1 py-2 px-3 text-center text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] bg-[#17191b] hover:bg-[#34383c] hover:text-white rounded border border-[#34383c] transition-colors"
          >
            View Profile
          </Link>
          <button
            type="button"
            onClick={() => setBookingOpen(true)}
            className="flex-1 py-2 px-3 text-center text-xs font-bold uppercase tracking-wider text-white bg-[#7b2529] hover:bg-[#922c31] rounded transition-colors shadow-sm"
          >
            Book Engineer
          </button>
        </div>
      </div>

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
      />
    </>
  );
}
