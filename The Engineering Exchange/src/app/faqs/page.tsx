"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FaqsPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does The Engineering Exchange differ from a recruitment agency?",
      a: "Traditional agencies mark up contractor rates by 25% to 35% and control client communication. The Engineering Exchange is a direct two-sided marketplace where companies search contractor profiles, view transparent rates, check live calendar availability, and arrange work directly with flat transparent platform fees (£50/day company fee, £25 contractor invoice fee).",
    },
    {
      q: "How is contractor verification handled?",
      a: "Contractors submit their formal qualifications (e.g. City & Guilds, NVQ Level 3), safety passports (CCNSG / CSCS / JIB), and public liability insurance (£5M minimum). Our compliance team validates these credentials before granting verified badge status.",
    },
    {
      q: "Who can see private contractor documents and contact details?",
      a: "Contractor privacy is paramount. Full qualification certificates, insurance policies, and direct contact details remain restricted until a company submits a formal access request and the contractor grants permission.",
    },
    {
      q: "How do timesheets and site manager sign-offs work?",
      a: "Contractors log their daily hours, start/finish times, break deductions, and work handover notes via their mobile device. The client's site manager or shift supervisor can review and apply an electronic digital signature directly on a phone or tablet.",
    },
    {
      q: "What is the 7-day payment holding resolution period?",
      a: "Once client payment is received for an approved timesheet, the funds enter a 7-day holding window. This ensures both parties have time to verify work quality and resolve any discrepancies before funds are released to the contractor's bank account.",
    },
    {
      q: "Is contractor registration free?",
      a: "Yes. During the platform launch period, contractor registration, profile creation, and marketplace directory listing are 100% free. Future optional membership tiers may introduce automated calendar syncing and priority job alerts at £10/month.",
    },
    {
      q: "What commercial fee do companies pay?",
      a: "Companies pay £50 per person per day for hiring engineers through the platform. This fee covers automated invoicing, mobile timesheet sign-offs, and qualification compliance auditing.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#101214] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-10">
        
        <div className="text-center space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
            Frequently Asked Questions
          </span>
          <h1 className="text-3xl font-black text-white font-heading">
            Everything You Need to Know
          </h1>
          <p className="text-xs sm:text-sm text-[#aeb3b7]">
            Answers to common questions about contractor vetting, plant bookings, and digital sign-offs.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="bg-[#17191b] border border-[#34383c] rounded-xl overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-white hover:text-amber-400"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#aeb3b7] transition-transform ${
                      isOpen ? "rotate-180 text-amber-400" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-5 pb-5 text-xs text-[#aeb3b7] leading-relaxed border-t border-[#34383c]/50 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
