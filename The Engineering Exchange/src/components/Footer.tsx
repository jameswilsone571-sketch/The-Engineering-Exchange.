import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, CheckCircle2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#101214] border-t border-[#34383c] text-[#aeb3b7] text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="relative w-16 h-16 flex-shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="The Engineering Exchange"
                  fill
                  sizes="64px"
                  className="object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
                />
              </div>
              <div>
                <h3 className="text-white font-bold tracking-tight text-lg uppercase font-heading">
                  THE ENGINEERING EXCHANGE
                </h3>
                <p className="text-[#d1d4d6] text-xs tracking-wider uppercase font-medium">
                  INDUSTRIAL SOLUTIONS & COMMUNITY
                </p>
              </div>
            </div>
            
            <p className="text-xs text-[#aeb3b7] leading-relaxed max-w-sm">
              The premier UK engineering marketplace connecting manufacturing facilities, steelworks, 
              mills, and industrial plants with qualified, experienced self-employed engineering professionals.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#d1d4d6] pt-1">
              <ShieldCheck className="w-4 h-4 text-[#7b2529]" />
              <span>Independent UK Engineering Marketplace</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#aeb3b7]">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Direct Company-to-Engineer Matching</span>
            </div>
          </div>

          {/* Column 1: Company */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider font-mono">
              Company
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: For Companies */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider font-mono">
              For Companies
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/engineers" className="hover:text-white transition-colors">
                  Find Engineers
                </Link>
              </li>
              <li>
                <Link href="/company/dashboard?action=post" className="hover:text-white transition-colors">
                  Post a Job
                </Link>
              </li>
              <li>
                <Link href="/register/company" className="hover:text-white transition-colors">
                  Company Registration
                </Link>
              </li>
              <li>
                <Link href="/for-companies" className="hover:text-white transition-colors">
                  Hiring Solutions
                </Link>
              </li>
              <li>
                <Link href="/company/dashboard" className="hover:text-white transition-colors">
                  Site Manager Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: For Contractors & Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider font-mono">
              For Contractors
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/jobs" className="hover:text-white transition-colors">
                  Find Work
                </Link>
              </li>
              <li>
                <Link href="/register/contractor" className="hover:text-white transition-colors">
                  Create a Profile
                </Link>
              </li>
              <li>
                <Link href="/for-contractors" className="hover:text-white transition-colors">
                  Contractor Benefits
                </Link>
              </li>
              <li>
                <Link href="/contractor/dashboard" className="hover:text-white transition-colors">
                  Contractor Portal
                </Link>
              </li>
              <li>
                <Link href="/timesheets" className="hover:text-white transition-colors">
                  Timesheets & Sign-Off
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Legal bar */}
        <div className="mt-12 pt-8 border-t border-[#34383c]/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#aeb3b7]">
          <div>
            <p>© The Engineering Exchange. All rights reserved.</p>
          </div>
          <div className="flex items-center gap-6 text-xs">
            <Link href="/faqs" className="hover:text-white transition-colors">
              FAQs
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>

        {/* Informational banner */}
        <div className="mt-6 pt-4 border-t border-[#34383c]/30 text-[11px] text-[#aeb3b7]/70 text-center">
          Demonstration prototype designed for UK industrial engineering companies and independent engineering contractors. 
          Verification processes designed to support confidence and transparency.
        </div>
      </div>
    </footer>
  );
}
