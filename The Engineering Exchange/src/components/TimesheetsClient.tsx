"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Clock,
  Building2,
  HardHat,
  CheckCircle2,
  PenTool,
  AlertCircle,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { DigitalSignatureModal } from "./DigitalSignatureModal";

export function TimesheetsClient({ initialTimesheets }: { initialTimesheets: any[] }) {
  const [timesheets, setTimesheets] = useState(initialTimesheets);
  const [selectedForSign, setSelectedForSign] = useState<any>(null);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="text-xs font-mono uppercase tracking-wider text-[#aeb3b7]">
          Site Operations
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-white font-heading mt-0.5">
          Timesheets & Digital Sign-Off
        </h1>
        <p className="text-xs sm:text-sm text-[#aeb3b7] mt-1">
          Designed for phones and site tablets. Instant electronic signature approvals trigger weekly B2B invoicing.
        </p>
      </div>

      <div className="space-y-4">
        {timesheets.map((ts) => (
          <div
            key={ts.id}
            className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 space-y-4 text-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#34383c] pb-4">
              <div>
                <span className="font-mono text-amber-400 font-bold text-xs">{ts.jobReference}</span>
                <h3 className="text-base font-bold text-white mt-0.5">{ts.companyName}</h3>
                <p className="text-xs text-[#aeb3b7]">
                  Contractor: <strong className="text-white">{ts.contractorName}</strong>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    ts.status === "Approved"
                      ? "bg-emerald-950 text-emerald-400 border border-emerald-600/40"
                      : "bg-amber-950 text-amber-300 border border-amber-600/40"
                  }`}
                >
                  {ts.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[#d1d4d6]">
              <div>
                <span className="text-[10px] text-[#aeb3b7] uppercase block">Shift Date</span>
                <span className="font-bold">{ts.workDate}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#aeb3b7] uppercase block">Shift Hours</span>
                <span>{ts.startTime} - {ts.finishTime}</span>
              </div>
              <div>
                <span className="text-[10px] text-[#aeb3b7] uppercase block">Break Deducted</span>
                <span>{ts.breakMinutes} mins</span>
              </div>
              <div>
                <span className="text-[10px] text-[#aeb3b7] uppercase block">Total Net Billable</span>
                <span className="font-mono font-bold text-amber-400 text-sm">
                  {ts.totalHours} hrs
                </span>
              </div>
            </div>

            <div className="bg-[#101214] p-3 rounded-lg border border-[#34383c]">
              <span className="font-semibold text-white block mb-1">Scope & Handover Notes:</span>
              <p className="text-[#aeb3b7] leading-relaxed">{ts.workDescription}</p>
            </div>

            {ts.siteManagerSignature ? (
              <div className="p-3 bg-emerald-950/20 border border-emerald-600/30 rounded-lg flex items-center gap-2 text-emerald-300">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span className="font-mono">{ts.siteManagerSignature}</span>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <p className="text-[11px] text-[#aeb3b7]">
                  Awaiting site supervisor or plant maintenance manager review.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedForSign(ts)}
                  className="w-full sm:w-auto px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold uppercase tracking-wider text-xs rounded-lg transition-colors flex items-center justify-center gap-2 shadow-md"
                >
                  <PenTool className="w-3.5 h-3.5" />
                  <span>Site Manager Sign-Off</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedForSign && (
        <DigitalSignatureModal
          isOpen={!!selectedForSign}
          onClose={() => setSelectedForSign(null)}
          timesheet={selectedForSign}
          onSuccess={() => {
            setTimesheets((prev) =>
              prev.map((t) =>
                t.id === selectedForSign.id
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
    </div>
  );
}
