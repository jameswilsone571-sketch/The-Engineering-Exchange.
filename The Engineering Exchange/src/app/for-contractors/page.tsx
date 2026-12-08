import Link from "next/link";
import { HardHat, DollarSign, Calendar, ShieldCheck, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

export default function ForContractorsPage() {
  return (
    <div className="min-h-screen bg-[#101214] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Launch Benefit: Free Contractor Registration</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white font-heading">
            More Outages. Direct Clients. Prompt Payouts.
          </h1>
          <p className="text-xs sm:text-sm text-[#aeb3b7] leading-relaxed">
            The Engineering Exchange puts qualified self-employed engineers directly in front of maintenance and site managers across the UK.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 space-y-3">
            <HardHat className="w-8 h-8 text-amber-400" />
            <h3 className="text-base font-bold text-white">Full Commercial Control</h3>
            <p className="text-xs text-[#aeb3b7] leading-relaxed">
              Set your own hourly rate, 12-hour shift rate, weekend rates, and travel radius. No agency forcing discounts on your trade value.
            </p>
          </div>

          <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 space-y-3">
            <Calendar className="w-8 h-8 text-emerald-400" />
            <h3 className="text-base font-bold text-white">Live Availability Calendar</h3>
            <p className="text-xs text-[#aeb3b7] leading-relaxed">
              One tap toggles dates between Available, Booked, and Rest Day. Avoid receiving nuisance calls when you are already committed on outage.
            </p>
          </div>

          <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 space-y-3">
            <ShieldCheck className="w-8 h-8 text-[#7b2529]" />
            <h3 className="text-base font-bold text-white">Privacy & Credential Protection</h3>
            <p className="text-xs text-[#aeb3b7] leading-relaxed">
              Your personal contact info and insurance documents remain private until you explicitly approve a client's project access request.
            </p>
          </div>
        </div>

        <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white">Ready to list your engineering skills?</h3>
            <p className="text-xs text-[#aeb3b7] mt-1">
              Join free today and build your verified industry credentials portfolio.
            </p>
          </div>
          <Link
            href="/register/contractor"
            className="px-6 py-3 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <span>Create Profile Free</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
