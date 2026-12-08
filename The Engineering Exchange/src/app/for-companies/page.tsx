import Link from "next/link";
import { Building2, Search, ShieldCheck, CheckCircle2, ArrowRight, HardHat, FileCheck2, Clock } from "lucide-react";

export default function ForCompaniesPage() {
  return (
    <div className="min-h-screen bg-[#101214] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
            For Engineering Sites & Facilities
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white font-heading">
            Rapid Engineering Talent Deployment
          </h1>
          <p className="text-xs sm:text-sm text-[#aeb3b7] leading-relaxed">
            Eliminate costly recruitment agency markups and lengthy phone calls. Search certified contractors, 
            view real-time availability, and coordinate plant outage support directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 space-y-3">
            <Clock className="w-8 h-8 text-[#7b2529]" />
            <h3 className="text-base font-bold text-white">Immediate Breakdown Cover</h3>
            <p className="text-xs text-[#aeb3b7] leading-relaxed">
              Find multi-skilled fitters and electricians within a 50-mile radius who are marked available today for emergency call-out.
            </p>
          </div>

          <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 space-y-3">
            <ShieldCheck className="w-8 h-8 text-emerald-400" />
            <h3 className="text-base font-bold text-white">Full Safety Passport Auditing</h3>
            <p className="text-xs text-[#aeb3b7] leading-relaxed">
              Every contractor profile displays verified credentials (CCNSG, 18th Edition, LOLER, £5M PL insurance) before site arrival.
            </p>
          </div>

          <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 space-y-3">
            <FileCheck2 className="w-8 h-8 text-amber-400" />
            <h3 className="text-base font-bold text-white">Mobile Digital Sign-Off</h3>
            <p className="text-xs text-[#aeb3b7] leading-relaxed">
              Site managers sign shift timesheets with one touch on phones or tablets. Transparent £50/day fee replaces 30% agency cuts.
            </p>
          </div>
        </div>

        <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white">Ready to inspect available engineers?</h3>
            <p className="text-xs text-[#aeb3b7] mt-1">
              Browse 1,450+ contractors by profession, location, rate, and calendar availability.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/engineers"
              className="px-6 py-3 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors"
            >
              Browse Directory
            </Link>
            <Link
              href="/register/company"
              className="px-6 py-3 bg-[#101214] hover:bg-[#34383c] text-white text-xs font-bold uppercase tracking-wider rounded-xl border border-[#34383c] transition-colors"
            >
              Register Company
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
