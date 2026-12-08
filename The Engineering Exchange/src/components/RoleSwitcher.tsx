"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, UserCheck, Building2, Eye, ArrowRight } from "lucide-react";

export function RoleSwitcher() {
  const pathname = usePathname();

  return (
    <div className="bg-[#101214] border-b border-[#34383c]/60 text-xs text-[#aeb3b7] py-2 px-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#7b2529] text-white tracking-wider uppercase">
            Interactive Prototype
          </span>
          <span className="hidden sm:inline text-[#d1d4d6]">
            Switch live perspective:
          </span>
        </div>

        <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
          <Link
            href="/"
            className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs transition-colors ${
              pathname === "/"
                ? "bg-[#34383c] text-white font-medium"
                : "text-[#d1d4d6] hover:text-white hover:bg-[#17191b]"
            }`}
          >
            <Eye className="w-3.5 h-3.5 text-blue-400" />
            <span>Public Website</span>
          </Link>

          <Link
            href="/engineers"
            className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs transition-colors ${
              pathname.startsWith("/engineers")
                ? "bg-[#34383c] text-white font-medium"
                : "text-[#d1d4d6] hover:text-white hover:bg-[#17191b]"
            }`}
          >
            <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Find Engineers</span>
          </Link>

          <Link
            href="/jobs"
            className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs transition-colors ${
              pathname.startsWith("/jobs")
                ? "bg-[#34383c] text-white font-medium"
                : "text-[#d1d4d6] hover:text-white hover:bg-[#17191b]"
            }`}
          >
            <span>Find Work</span>
          </Link>

          <Link
            href="/contractor/dashboard"
            className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs transition-colors ${
              pathname.startsWith("/contractor")
                ? "bg-[#7b2529] text-white font-medium"
                : "text-[#d1d4d6] hover:text-white hover:bg-[#17191b]"
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span>Contractor Portal</span>
          </Link>

          <Link
            href="/company/dashboard"
            className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs transition-colors ${
              pathname.startsWith("/company")
                ? "bg-[#7b2529] text-white font-medium"
                : "text-[#d1d4d6] hover:text-white hover:bg-[#17191b]"
            }`}
          >
            <Building2 className="w-3.5 h-3.5 text-amber-400" />
            <span>Company Portal</span>
          </Link>

          <Link
            href="/admin"
            className={`flex items-center gap-1 px-2.5 py-1 rounded text-xs transition-colors ${
              pathname.startsWith("/admin")
                ? "bg-[#7b2529] text-white font-medium"
                : "text-[#d1d4d6] hover:text-white hover:bg-[#17191b]"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-red-400" />
            <span>Admin</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
