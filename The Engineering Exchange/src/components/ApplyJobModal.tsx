"use client";

import { useState } from "react";
import { X, CheckCircle, Briefcase, AlertCircle } from "lucide-react";

interface ApplyJobModalProps {
  isOpen: boolean;
  onClose: () => void;
  job: {
    id: number;
    title: string;
    companyName: string;
    location: string;
    rateAmount: string;
    rateType: string;
  };
  onSuccess?: () => void;
}

export function ApplyJobModal({ isOpen, onClose, job, onSuccess }: ApplyJobModalProps) {
  const [contractorName, setContractorName] = useState("David Mitchell");
  const [proposedRate, setProposedRate] = useState(job.rateAmount);
  const [earliestStart, setEarliestStart] = useState("Immediate");
  const [coverNote, setCoverNote] = useState(
    "14 years heavy industrial maintenance experience. Fully equipped with calibrated precision tools and current CCNSG Passport. Ready for immediate induction."
  );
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
          action: "apply",
          jobId: job.id,
          contractorName,
          proposedRate,
          coverNote,
        }),
      });

      if (!res.ok) throw new Error("Failed to submit application");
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
      <div className="bg-[#17191b] border border-[#34383c] rounded-xl max-w-lg w-full text-white shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-[#101214] border-b border-[#34383c] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-base font-bold text-white font-heading">
                Apply for Opportunity
              </h3>
              <p className="text-xs text-[#aeb3b7]">{job.title} — {job.companyName}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#aeb3b7] hover:text-white rounded hover:bg-[#34383c]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
              <CheckCircle className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Application Dispatched</h4>
            <p className="text-xs text-[#d1d4d6]">
              Your profile credentials and proposed rate have been submitted directly to{" "}
              <strong>{job.companyName}</strong>. You will be alerted as soon as the site hiring team reviews your application.
            </p>
            <div className="pt-3">
              <button
                onClick={onClose}
                className="px-5 py-2 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {error && (
              <div className="p-2.5 bg-red-950/60 border border-red-800 text-red-200 text-xs rounded flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                Contractor Name *
              </label>
              <input
                type="text"
                required
                value={contractorName}
                onChange={(e) => setContractorName(e.target.value)}
                className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Proposed Rate (£/{job.rateType})
                </label>
                <input
                  type="number"
                  step="0.50"
                  required
                  value={proposedRate}
                  onChange={(e) => setProposedRate(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Earliest Start
                </label>
                <input
                  type="text"
                  value={earliestStart}
                  onChange={(e) => setEarliestStart(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                Cover Note / Relevant Site Experience *
              </label>
              <textarea
                required
                rows={3}
                value={coverNote}
                onChange={(e) => setCoverNote(e.target.value)}
                className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
              />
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
                {loading ? "Submitting..." : "Submit Application"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
