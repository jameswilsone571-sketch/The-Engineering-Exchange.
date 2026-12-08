import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, Factory, Users, Wrench } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#101214] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        
        <div className="text-center space-y-3">
          <div className="relative w-20 h-20 mx-auto mb-4">
            <Image
              src="/images/logo.png"
              alt="The Engineering Exchange"
              fill
              className="object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]"
            />
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#aeb3b7]">
            Industrial Solutions & Community
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white font-heading">
            About The Engineering Exchange
          </h1>
          <p className="text-xs sm:text-sm text-[#aeb3b7] max-w-2xl mx-auto leading-relaxed">
            The dedicated digital marketplace created specifically for the people, plants, and workshops 
            that keep United Kingdom industry moving forward.
          </p>
        </div>

        <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-8 space-y-6 text-xs sm:text-sm text-[#d1d4d6] leading-relaxed">
          <h2 className="text-lg font-bold text-white font-heading">Our Purpose</h2>
          <p>
            Across Britain, thousands of manufacturing plants, steelworks, chemical sites, paper mills, and 
            fabrication workshops experience unplanned machine breakdowns and urgent shutdown outages every single week. 
            At the same time, skilled, time-served mechanical fitters, coded welders, electrical engineers, and 
            automation technicians operate as independent contractors.
          </p>
          <p>
            Historically, bridging this gap required relying on non-specialist recruitment agencies that charged 
            up to 30% markups, or informal word-of-mouth networks with zero visibility into contractor insurance 
            or real-time availability.
          </p>
          <p>
            <strong>The Engineering Exchange</strong> was founded to provide a modern, transparent, specialist engineering 
            marketplace where industrial sites can connect directly with qualified, vetted contractors in minutes.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#34383c]">
            <div className="p-4 bg-[#101214] rounded-xl border border-[#34383c]">
              <Factory className="w-6 h-6 text-[#7b2529] mb-2" />
              <h3 className="font-bold text-white text-xs">UK Plant Focused</h3>
              <p className="text-[11px] text-[#aeb3b7] mt-1">Built around real site procedures, PPE rules, and outage shifts.</p>
            </div>
            <div className="p-4 bg-[#101214] rounded-xl border border-[#34383c]">
              <ShieldCheck className="w-6 h-6 text-emerald-400 mb-2" />
              <h3 className="font-bold text-white text-xs">Vetted Credentials</h3>
              <p className="text-[11px] text-[#aeb3b7] mt-1">Independent checking of CCNSG safety passports and £5M liability.</p>
            </div>
            <div className="p-4 bg-[#101214] rounded-xl border border-[#34383c]">
              <Wrench className="w-6 h-6 text-amber-400 mb-2" />
              <h3 className="font-bold text-white text-xs">Direct B2B Terms</h3>
              <p className="text-[11px] text-[#aeb3b7] mt-1">Transparent flat fees (£50/day company, £25 contractor invoice fee).</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
