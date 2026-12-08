"use client";

import { useState } from "react";
import { X, CheckCircle, Briefcase, Plus, AlertCircle } from "lucide-react";

interface PostJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function PostJobModal({ isOpen, onClose, onSuccess }: PostJobModalProps) {
  const [companyName, setCompanyName] = useState("British Steel Scunthorpe Works");
  const [title, setTitle] = useState("Shift Maintenance Mechanical Engineer");
  const [industry, setIndustry] = useState("Steelworks");
  const [location, setLocation] = useState("Scunthorpe, North Lincolnshire");
  const [jobType, setJobType] = useState("Immediate");
  const [duration, setDuration] = useState("5 days");
  const [startDate, setStartDate] = useState("Immediate");
  const [rateType, setRateType] = useState("hourly");
  const [rateAmount, setRateAmount] = useState("36.00");
  const [workingHours, setWorkingHours] = useState("07:00 - 19:00 (12-hour shifts)");
  const [description, setDescription] = useState(
    "Urgent requirement for skilled mechanical fitter to support continuous rolling mill maintenance, pump overhauls, and hydraulic fault-finding."
  );
  const [requiredSkills, setRequiredSkills] = useState("Hydraulics, Bearings, Laser Alignment, LOTO");
  const [requiredQualifications, setRequiredQualifications] = useState("NVQ Level 3 Mechanical, CCNSG Safety Passport");
  const [ppeRequirements, setPpeRequirements] = useState("Hard hat, safety glasses, high-vis jacket, cut-5 gloves, steel toecaps");

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName,
          title,
          industry,
          location,
          jobType,
          duration,
          startDate,
          workingHours,
          rateType,
          rateAmount,
          description,
          requiredSkills: requiredSkills.split(",").map((s) => s.trim()),
          requiredQualifications: requiredQualifications.split(",").map((q) => q.trim()),
          ppeRequirements,
        }),
      });

      if (!res.ok) throw new Error("Failed to post job");
      setSubmitted(true);
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="bg-[#17191b] border border-[#34383c] rounded-xl max-w-2xl w-full text-white shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-[#101214] border-b border-[#34383c] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-[#7b2529]" />
            <h3 className="text-base font-bold text-white font-heading">
              Post an Engineering Opportunity
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#aeb3b7] hover:text-white rounded hover:bg-[#34383c]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Listing Live on Marketplace</h4>
            <p className="text-xs text-[#d1d4d6]">
              Your opportunity is now visible to qualified contractors across the UK.
            </p>
            <div className="pt-3">
              <button
                onClick={onClose}
                className="px-5 py-2 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            {error && (
              <div className="p-2.5 bg-red-950/60 border border-red-800 text-red-200 text-xs rounded flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Job Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Industry Sector *
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                >
                  <option value="Steelworks">Steelworks</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Paper Mills">Paper Mills</option>
                  <option value="Industrial Maintenance">Industrial Maintenance</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                  <option value="Fabrication">Fabrication</option>
                  <option value="Production Facilities">Production Facilities</option>
                  <option value="Plant & Machinery">Plant & Machinery</option>
                  <option value="Specialist Engineering">Specialist Engineering</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Location (UK City/Region)
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Deployment Type
                </label>
                <select
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                >
                  <option value="Immediate">Immediate Breakdown</option>
                  <option value="Contract">Planned Contract</option>
                  <option value="Short-Term">Short-Term Outage</option>
                  <option value="Shutdown">Major Shutdown</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Expected Duration
                </label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Rate Type
                </label>
                <select
                  value={rateType}
                  onChange={(e) => setRateType(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                >
                  <option value="hourly">Hourly (£/hr)</option>
                  <option value="shift">12-Hour Shift (£/shift)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Indicative Rate (£)
                </label>
                <input
                  type="number"
                  step="0.50"
                  value={rateAmount}
                  onChange={(e) => setRateAmount(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Working Hours / Shift
                </label>
                <input
                  type="text"
                  value={workingHours}
                  onChange={(e) => setWorkingHours(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                Description & Plant Context *
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Required Skills (comma separated)
                </label>
                <input
                  type="text"
                  value={requiredSkills}
                  onChange={(e) => setRequiredSkills(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Required Qualifications
                </label>
                <input
                  type="text"
                  value={requiredQualifications}
                  onChange={(e) => setRequiredQualifications(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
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
                className="px-5 py-2 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors disabled:opacity-50"
              >
                {loading ? "Publishing..." : "Publish Opportunity"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
