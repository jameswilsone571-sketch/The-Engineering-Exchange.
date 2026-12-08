"use client";

import { useState } from "react";
import { X, Calendar, Clock, MapPin, HardHat, FileCheck2, AlertCircle, CheckCircle } from "lucide-react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  contractor: {
    id: number;
    fullName: string;
    profession: string;
    hourlyRate: string;
    shiftRate: string;
    location: string;
  };
  onSuccess?: () => void;
}

export function BookingModal({ isOpen, onClose, contractor, onSuccess }: BookingModalProps) {
  const [jobTitle, setJobTitle] = useState("Planned Maintenance & Breakdown Cover");
  const [siteAddress, setSiteAddress] = useState("British Steel Scunthorpe Works, Gate 4 Hub, DN16 1XA");
  const [siteContactName, setSiteContactName] = useState("Graham Hughes");
  const [siteContactPhone, setSiteContactPhone] = useState("+44 1724 404040");
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [endDate, setEndDate] = useState(
    new Date(Date.now() + 86400000 * 3).toISOString().slice(0, 10)
  );
  const [totalDays, setTotalDays] = useState(3);
  const [rateType, setRateType] = useState<"hourly" | "shift">("hourly");
  const [agreedRate, setAgreedRate] = useState(contractor.hourlyRate || "35.00");
  const [workingHours, setWorkingHours] = useState("07:00 - 19:00 (12-hour shift)");
  const [ppeRequirements, setPpeRequirements] = useState(
    "Hard hat, safety glasses, high-vis jacket, cut-5 safety gloves, steel toecap boots"
  );
  const [inductionRequirements, setInductionRequirements] = useState(
    "Valid CCNSG Passport required at gate security. 30-minute safety video briefing."
  );
  const [siteRules, setSiteRules] = useState(
    "Strict 10mph site limit. Mandatory permit-to-work before commencing hot works. Zero alcohol/drugs."
  );
  const [additionalInstructions, setAdditionalInstructions] = useState(
    "Report to Gate 4 contractor security office at 06:45 on morning of arrival."
  );

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  // Financial calculations
  const daysNum = Math.max(1, Number(totalDays) || 1);
  const rateNum = Number(agreedRate) || 35;
  const grossTotal = rateType === "shift" ? daysNum * rateNum : daysNum * 11 * rateNum;
  const companyPlatformFee = daysNum * 50; // £50/day hiring fee
  const contractorServiceFee = 25; // £25 flat
  const contractorNet = grossTotal - contractorServiceFee;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contractorId: contractor.id,
          contractorName: contractor.fullName,
          companyName: "British Steel Scunthorpe Works",
          jobTitle,
          siteAddress,
          siteContactName,
          siteContactPhone,
          startDate,
          endDate,
          workingHours,
          agreedRate,
          rateType,
          totalDays: daysNum,
          siteRules,
          inductionRequirements,
          ppeRequirements,
          additionalInstructions,
        }),
      });

      if (!res.ok) throw new Error("Failed to create booking");

      setSubmitted(true);
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-[#17191b] border border-[#34383c] rounded-xl max-w-2xl w-full text-white shadow-2xl my-8 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-[#101214] border-b border-[#34383c] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#aeb3b7]">
              Industrial Booking Confirmation
            </span>
            <h3 className="text-lg font-bold text-white font-heading">
              Arrange Booking: {contractor.fullName}
            </h3>
            <p className="text-xs text-[#d1d4d6]">{contractor.profession}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#aeb3b7] hover:text-white rounded-lg hover:bg-[#34383c]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-white">Booking Confirmed & Dispatched</h4>
            <p className="text-sm text-[#d1d4d6] max-w-md mx-auto">
              The booking notification and site instructions have been issued to{" "}
              <strong>{contractor.fullName}</strong>. You can monitor induction progress and 
              timesheets directly inside your Company Dashboard.
            </p>
            <div className="pt-4 flex justify-center gap-3">
              <button
                onClick={onClose}
                className="px-5 py-2.5 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors"
              >
                Close Window
              </button>
              <a
                href="/company/dashboard"
                className="px-5 py-2.5 bg-[#34383c] hover:bg-[#454a50] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors"
              >
                View in Company Portal
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
            {error && (
              <div className="p-3 bg-red-950/60 border border-red-800 text-red-200 text-xs rounded-lg flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Scope & Role */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Job Title / Scope of Work *
                </label>
                <input
                  type="text"
                  required
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Site Address / Plant Unit *
                </label>
                <input
                  type="text"
                  required
                  value={siteAddress}
                  onChange={(e) => setSiteAddress(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
            </div>

            {/* Dates & Shifts */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  required
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Total Working Days
                </label>
                <input
                  type="number"
                  min="1"
                  max="90"
                  value={totalDays}
                  onChange={(e) => setTotalDays(Number(e.target.value))}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
            </div>

            {/* Rate & Hours */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Rate Structure
                </label>
                <select
                  value={rateType}
                  onChange={(e) => {
                    const val = e.target.value as "hourly" | "shift";
                    setRateType(val);
                    setAgreedRate(val === "shift" ? contractor.shiftRate || "420.00" : contractor.hourlyRate || "35.00");
                  }}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                >
                  <option value="hourly">Hourly Rate (£/hr)</option>
                  <option value="shift">12-Hour Shift Rate (£/shift)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Agreed Rate (£)
                </label>
                <input
                  type="number"
                  step="0.50"
                  value={agreedRate}
                  onChange={(e) => setAgreedRate(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Working Shift Hours
                </label>
                <input
                  type="text"
                  value={workingHours}
                  onChange={(e) => setWorkingHours(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
            </div>

            {/* Site Contact */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Site Manager / Lead Contact
                </label>
                <input
                  type="text"
                  value={siteContactName}
                  onChange={(e) => setSiteContactName(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Site Contact Telephone
                </label>
                <input
                  type="tel"
                  value={siteContactPhone}
                  onChange={(e) => setSiteContactPhone(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
            </div>

            {/* Safety & Compliance */}
            <div className="space-y-2 bg-[#101214] p-3 rounded border border-[#34383c]">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#d1d4d6]">
                <HardHat className="w-4 h-4 text-amber-400" />
                <span>Site Induction & PPE Requirements</span>
              </div>
              <textarea
                rows={2}
                value={ppeRequirements}
                onChange={(e) => setPpeRequirements(e.target.value)}
                placeholder="Required PPE"
                className="w-full bg-[#17191b] border border-[#34383c] rounded px-2.5 py-1.5 text-xs text-white focus:outline-none"
              />
              <textarea
                rows={2}
                value={inductionRequirements}
                onChange={(e) => setInductionRequirements(e.target.value)}
                placeholder="Induction requirements"
                className="w-full bg-[#17191b] border border-[#34383c] rounded px-2.5 py-1.5 text-xs text-white focus:outline-none"
              />
            </div>

            {/* Financial summary breakdown */}
            <div className="bg-[#101214] p-4 rounded-lg border border-[#34383c] space-y-2 text-xs">
              <span className="font-semibold text-white uppercase tracking-wider">
                Booking Cost Breakdown
              </span>
              <div className="flex justify-between text-[#aeb3b7]">
                <span>
                  Contractor Value ({daysNum} days @ £{agreedRate}/{rateType === "shift" ? "shift" : "hr"}):
                </span>
                <span className="font-mono text-white">£{grossTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#aeb3b7]">
                <span>Company Marketplace Fee (£50/person/day):</span>
                <span className="font-mono text-white">£{companyPlatformFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-[#aeb3b7]">
                <span>Contractor Payout (less £25 platform service fee):</span>
                <span className="font-mono text-emerald-400">£{contractorNet.toFixed(2)}</span>
              </div>
              <div className="border-t border-[#34383c] pt-2 flex justify-between text-sm font-bold text-white">
                <span>Total Invoice to Company:</span>
                <span className="font-mono text-amber-400">
                  £{(grossTotal + companyPlatformFee).toFixed(2)}
                </span>
              </div>
              <p className="text-[11px] text-[#aeb3b7]/80 pt-1">
                * Payment will be invoiced upon timesheet sign-off. Work is subject to 7-day holding resolution workflow before release.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-[#aeb3b7] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors disabled:opacity-50"
              >
                {loading ? "Confirming Booking..." : "Confirm & Send Booking"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
