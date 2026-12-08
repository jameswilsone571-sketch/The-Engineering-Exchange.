"use client";

import { useState } from "react";
import { X, Lock, ShieldCheck, CheckCircle2, AlertCircle } from "lucide-react";

interface RequestDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  contractor: {
    id: number;
    fullName: string;
    profession: string;
  };
  documentTitle?: string;
  documentId?: number;
  onSuccess?: () => void;
}

export function RequestDocumentModal({
  isOpen,
  onClose,
  contractor,
  documentTitle = "CCNSG Safety Passport / Insurance Certificate",
  documentId,
  onSuccess,
}: RequestDocumentModalProps) {
  const [companyName, setCompanyName] = useState("British Steel Scunthorpe Works");
  const [requesterName, setRequesterName] = useState("Graham Hughes (Plant Maintenance Manager)");
  const [reason, setReason] = useState(
    "Site safety and subcontractor audit requirement for upcoming maintenance contract."
  );
  const [selectedDoc, setSelectedDoc] = useState(documentTitle);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/document-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contractorId: contractor.id,
          documentId,
          documentTitle: selectedDoc,
          companyName,
          requesterName,
          reason,
        }),
      });

      if (!res.ok) throw new Error("Failed to request access");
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
            <Lock className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-base font-bold text-white font-heading">
                Request Document Access
              </h3>
              <p className="text-xs text-[#aeb3b7]">Contractor: {contractor.fullName}</p>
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
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-lg font-bold text-white">Access Request Dispatched</h4>
            <p className="text-xs text-[#d1d4d6] leading-relaxed">
              In accordance with The Engineering Exchange privacy protocols, {contractor.fullName} must 
              approve your request before documents are released. You will receive an immediate notification 
              once granted.
            </p>
            <div className="pt-3">
              <button
                onClick={onClose}
                className="px-5 py-2 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="bg-[#101214] p-3 rounded text-xs text-[#aeb3b7] border border-[#34383c] flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#7b2529] flex-shrink-0 mt-0.5" />
              <span>
                <strong>Privacy Protected:</strong> Qualifications and insurance policies are verified by 
                The Engineering Exchange and remain protected. Contractors authorise access per project.
              </span>
            </div>

            {error && (
              <div className="p-2.5 bg-red-950/60 border border-red-800 text-red-200 text-xs rounded flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                Requested Document
              </label>
              <select
                value={selectedDoc}
                onChange={(e) => setSelectedDoc(e.target.value)}
                className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
              >
                <option value="CCNSG Safety Passport (National)">
                  CCNSG Safety Passport (National)
                </option>
                <option value="City & Guilds 2382-18 18th Edition Regulations">
                  City & Guilds 2382-18 18th Edition Regulations
                </option>
                <option value="Hiscox £5M Public & Products Liability Insurance">
                  Hiscox £5M Public & Products Liability Insurance
                </option>
                <option value="CompEx Ex01-Ex04 Hazardous Areas Certification">
                  CompEx Ex01-Ex04 Hazardous Areas Certification
                </option>
                <option value="NVQ Level 3 Mechanical Maintenance Credentials">
                  NVQ Level 3 Mechanical Maintenance Credentials
                </option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                Your Company Name *
              </label>
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                Requester Name & Title *
              </label>
              <input
                type="text"
                required
                value={requesterName}
                onChange={(e) => setRequesterName(e.target.value)}
                className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                Reason for Access Request *
              </label>
              <textarea
                required
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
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
                {loading ? "Sending..." : "Submit Access Request"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
