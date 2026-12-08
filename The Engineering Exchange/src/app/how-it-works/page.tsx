import Link from "next/link";
import { Search, Users, Calendar, CreditCard, FileText, ShieldCheck, Briefcase, ArrowRight, CheckCircle2 } from "lucide-react";

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[#101214] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
            Marketplace Architecture
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white font-heading">
            How The Engineering Exchange Operates
          </h1>
          <p className="text-xs sm:text-sm text-[#aeb3b7] leading-relaxed">
            A specialist two-sided industrial platform designed to streamline short-term and contract engineering 
            recruitment across the United Kingdom without traditional recruitment agency friction.
          </p>
        </div>

        {/* Pathway 1: For Companies */}
        <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#34383c] pb-6">
            <div>
              <span className="px-2.5 py-1 rounded bg-[#7b2529] text-white text-xs font-bold uppercase tracking-wider">
                For Engineering Companies & Plants
              </span>
              <h2 className="text-2xl font-bold text-white font-heading mt-2">
                Deploying Skilled Contractors to Your Site
              </h2>
            </div>
            <Link
              href="/engineers"
              className="px-5 py-2.5 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors flex items-center gap-1.5"
            >
              <span>Search Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "Step 01",
                title: "Search & Filter",
                desc: "Filter by exact trade, machinery experience, geographic travel radius, and live calendar availability.",
                icon: Search,
              },
              {
                step: "Step 02",
                title: "Review & Audit",
                desc: "Inspect verified qualifications, safety passport statuses, and request private insurance files.",
                icon: ShieldCheck,
              },
              {
                step: "Step 03",
                title: "Confirm Booking",
                desc: "Issue work orders with site gate addresses, PPE requirements, shift schedules, and agreed rates.",
                icon: Calendar,
              },
              {
                step: "Step 04",
                title: "Sign & Pay",
                desc: "Digitally sign off hours on phone or tablet. Invoices include transparent £50/day fee structure.",
                icon: CreditCard,
              },
            ].map((st, idx) => (
              <div key={idx} className="bg-[#101214] p-5 rounded-xl border border-[#34383c] space-y-2">
                <span className="text-xs font-mono text-amber-400 font-bold">{st.step}</span>
                <div className="w-9 h-9 rounded-lg bg-[#17191b] border border-[#34383c] flex items-center justify-center text-[#7b2529] my-2">
                  <st.icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-white">{st.title}</h3>
                <p className="text-xs text-[#aeb3b7] leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Pathway 2: For Contractors */}
        <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#34383c] pb-6">
            <div>
              <span className="px-2.5 py-1 rounded bg-[#34383c] text-[#d1d4d6] text-xs font-bold uppercase tracking-wider">
                For Independent Engineering Contractors
              </span>
              <h2 className="text-2xl font-bold text-white font-heading mt-2">
                Winning Work & Managing Your Engineering Practice
              </h2>
            </div>
            <Link
              href="/register/contractor"
              className="px-5 py-2.5 bg-[#34383c] hover:bg-[#454a50] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors border border-[#aeb3b7]/30 flex items-center gap-1.5"
            >
              <span>Create Free Profile</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "Step 01",
                title: "Register Profile",
                desc: "Free 6-step registration. Detail your trades, sites worked, certifications, and commercial rates.",
                icon: FileText,
              },
              {
                step: "Step 02",
                title: "Get Verified",
                desc: "Platform checks your CCNSG, JIB or trade papers for the verified directory trust badge.",
                icon: ShieldCheck,
              },
              {
                step: "Step 03",
                title: "Set Availability",
                desc: "Keep your live calendar updated with available and booked days to receive direct requests.",
                icon: Calendar,
              },
              {
                step: "Step 04",
                title: "Weekly Payouts",
                desc: "Submit digital timesheets. Once client funds are in holding, payouts are released promptly.",
                icon: CreditCard,
              },
            ].map((st, idx) => (
              <div key={idx} className="bg-[#101214] p-5 rounded-xl border border-[#34383c] space-y-2">
                <span className="text-xs font-mono text-emerald-400 font-bold">{st.step}</span>
                <div className="w-9 h-9 rounded-lg bg-[#17191b] border border-[#34383c] flex items-center justify-center text-emerald-400 my-2">
                  <st.icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-white">{st.title}</h3>
                <p className="text-xs text-[#aeb3b7] leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
