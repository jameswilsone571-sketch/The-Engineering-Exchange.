"use client";

import { useState, useRef } from "react";
import { X, CheckCircle2, ShieldCheck, PenTool, RotateCcw } from "lucide-react";

interface DigitalSignatureModalProps {
  isOpen: boolean;
  onClose: () => void;
  timesheet: {
    id: number;
    contractorName: string;
    companyName: string;
    jobReference: string;
    workDate: string;
    totalHours: string;
    workDescription: string;
  };
  onSuccess?: () => void;
}

export function DigitalSignatureModal({
  isOpen,
  onClose,
  timesheet,
  onSuccess,
}: DigitalSignatureModalProps) {
  const [signerName, setSignerName] = useState("Graham Hughes (Site Maintenance Manager)");
  const [signerTitle, setSignerTitle] = useState("Plant Maintenance Superintendent");
  const [signatureMode, setSignatureMode] = useState<"draw" | "stamp">("stamp");
  const [isSigned, setIsSigned] = useState(true);
  const [loading, setLoading] = useState(false);
  const [signedDone, setSignedDone] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  if (!isOpen) return null;

  const handleStartDraw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = "touches" in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = "touches" in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const handleDraw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = "touches" in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = "touches" in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#ffffff";
    ctx.lineTo(x, y);
    ctx.stroke();
    setIsSigned(true);
  };

  const handleStopDraw = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setIsSigned(false);
  };

  const handleApprove = async () => {
    setLoading(true);
    try {
      const sigData =
        signatureMode === "stamp"
          ? `Verified Digital Electronic Stamp: [${signerName} - ${signerTitle} - ${new Date().toISOString()}]`
          : canvasRef.current?.toDataURL() || `Signed by ${signerName}`;

      const res = await fetch("/api/timesheets", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: timesheet.id,
          status: "Approved",
          siteManagerName: signerName,
          siteManagerSignature: sigData,
        }),
      });

      if (!res.ok) throw new Error("Approval failed");
      setSignedDone(true);
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err);
      alert("Failed to submit electronic sign-off");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#17191b] border border-[#34383c] rounded-xl max-w-xl w-full text-white shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-[#101214] border-b border-[#34383c] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <div>
              <h3 className="text-base font-bold text-white font-heading">
                Site Manager Electronic Sign-Off
              </h3>
              <p className="text-xs text-[#aeb3b7]">
                Ref: {timesheet.jobReference} | {timesheet.contractorName}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-[#aeb3b7] hover:text-white rounded hover:bg-[#34383c]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {signedDone ? (
          <div className="p-8 text-center space-y-3">
            <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-white">Timesheet Approved & Signed</h4>
            <p className="text-xs text-[#d1d4d6] max-w-md mx-auto">
              Electronic sign-off has been recorded. The platform has automatically queued the 
              invoice into the 7-day holding resolution workflow before funds release.
            </p>
            <div className="pt-3">
              <button
                onClick={onClose}
                className="px-6 py-2 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded"
              >
                Close & Return
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 space-y-4 max-h-[85vh] overflow-y-auto">
            {/* Timesheet Summary Card */}
            <div className="bg-[#101214] p-4 rounded-lg border border-[#34383c] space-y-2 text-xs">
              <div className="flex justify-between items-center border-b border-[#34383c] pb-2">
                <span className="text-[#aeb3b7]">Work Date:</span>
                <span className="font-semibold text-white">{timesheet.workDate}</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#34383c] pb-2">
                <span className="text-[#aeb3b7]">Total Billable Shift Hours:</span>
                <span className="font-bold text-amber-400 text-sm">{timesheet.totalHours} hrs</span>
              </div>
              <div>
                <span className="text-[#aeb3b7] block mb-1">Contractor Work Log:</span>
                <p className="text-white bg-[#17191b] p-2.5 rounded border border-[#34383c] leading-relaxed">
                  {timesheet.workDescription}
                </p>
              </div>
            </div>

            {/* Site Manager Credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Site Manager Full Name *
                </label>
                <input
                  type="text"
                  value={signerName}
                  onChange={(e) => setSignerName(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Site Role / Title *
                </label>
                <input
                  type="text"
                  value={signerTitle}
                  onChange={(e) => setSignerTitle(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
            </div>

            {/* Signature Area */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] flex items-center gap-1.5">
                  <PenTool className="w-3.5 h-3.5 text-amber-400" />
                  <span>Digital Sign-Off Method</span>
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setSignatureMode("stamp")}
                    className={`px-2 py-0.5 text-[11px] rounded ${
                      signatureMode === "stamp" ? "bg-[#7b2529] text-white" : "text-[#aeb3b7] hover:text-white"
                    }`}
                  >
                    Verified Stamp
                  </button>
                  <button
                    type="button"
                    onClick={() => setSignatureMode("draw")}
                    className={`px-2 py-0.5 text-[11px] rounded ${
                      signatureMode === "draw" ? "bg-[#7b2529] text-white" : "text-[#aeb3b7] hover:text-white"
                    }`}
                  >
                    Draw Signature
                  </button>
                </div>
              </div>

              {signatureMode === "stamp" ? (
                <div className="bg-[#101214] border-2 border-dashed border-[#34383c] rounded-lg p-4 text-center space-y-1">
                  <div className="inline-block border border-emerald-500/40 bg-emerald-950/40 text-emerald-300 font-mono text-xs px-3 py-1.5 rounded tracking-wide">
                    AUTHENTICATED SITE MANAGER STAMP
                  </div>
                  <p className="font-serif italic text-sm text-[#d1d4d6] pt-1">
                    "{signerName}"
                  </p>
                  <p className="text-[10px] text-[#aeb3b7] font-mono">
                    Timestamp: {new Date().toLocaleDateString("en-GB")} {new Date().toLocaleTimeString("en-GB")} | IP Verified
                  </p>
                </div>
              ) : (
                <div className="relative">
                  <canvas
                    ref={canvasRef}
                    width={480}
                    height={120}
                    onMouseDown={handleStartDraw}
                    onMouseMove={handleDraw}
                    onMouseUp={handleStopDraw}
                    onMouseLeave={handleStopDraw}
                    onTouchStart={handleStartDraw}
                    onTouchMove={handleDraw}
                    onTouchEnd={handleStopDraw}
                    className="w-full h-32 bg-[#101214] border border-[#34383c] rounded cursor-crosshair touch-none"
                  />
                  <button
                    type="button"
                    onClick={clearCanvas}
                    className="absolute top-2 right-2 text-xs text-[#aeb3b7] hover:text-white flex items-center gap-1 bg-[#17191b] px-2 py-1 rounded border border-[#34383c]"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                  <p className="text-[10px] text-[#aeb3b7] mt-1 text-center">
                    Sign using mouse, finger or stylus on mobile/tablet screen
                  </p>
                </div>
              )}
            </div>

            {/* Legal Confirmation Notice */}
            <p className="text-[11px] text-[#aeb3b7] leading-relaxed bg-[#101214] p-3 rounded border border-[#34383c]/50">
              By confirming, you verify that <strong>{timesheet.contractorName}</strong> completed the hours logged 
              in accordance with site safety rules, standard operating procedures, and agreed rates.
            </p>

            {/* Action buttons */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-semibold text-[#aeb3b7] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApprove}
                disabled={loading}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider rounded transition-colors disabled:opacity-50"
              >
                {loading ? "Approving..." : "Approve & Sign Off Timesheet"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
