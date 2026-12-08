"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, UserCheck, Briefcase, Shield, ArrowRight } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Find Talent", href: "/engineers" },
    { name: "Find Work", href: "/jobs" },
    { name: "How It Works", href: "/how-it-works" },
    { name: "For Contractors", href: "/for-contractors" },
    { name: "For Companies", href: "/for-companies" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#17191b]/95 backdrop-blur-md border-b border-[#34383c] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand Identity */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="relative w-14 h-14 flex-shrink-0 transition-transform group-hover:scale-105 duration-200">
              <Image
                src="/images/logo.png"
                alt="The Engineering Exchange - Industrial Solutions & Community"
                fill
                sizes="56px"
                className="object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold tracking-tight text-lg sm:text-xl font-heading leading-tight group-hover:text-[#d1d4d6] transition-colors">
                THE ENGINEERING EXCHANGE
              </span>
              <span className="text-[#aeb3b7] text-[10px] sm:text-[11px] tracking-[0.14em] uppercase font-medium">
                Industrial Solutions & Community
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? "text-white border-b-2 border-[#7b2529] pb-1"
                      : "text-[#d1d4d6] hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/engineers"
              className="inline-flex items-center justify-center px-3.5 py-2 rounded text-xs font-semibold uppercase tracking-wider text-white bg-[#7b2529] hover:bg-[#922c31] transition-all shadow-sm border border-[#7b2529]/40"
            >
              Find an Engineer
            </Link>
            <Link
              href="/jobs"
              className="inline-flex items-center justify-center px-3.5 py-2 rounded text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] bg-[#101214] hover:bg-[#34383c] hover:text-white transition-all border border-[#34383c]"
            >
              Find Work
            </Link>

            <div className="h-6 w-px bg-[#34383c] mx-1"></div>

            <Link
              href="/login"
              className="text-xs font-medium text-[#d1d4d6] hover:text-white px-2 py-1.5"
            >
              Log In
            </Link>
            <Link
              href="/register/contractor"
              className="inline-flex items-center text-xs font-medium text-white bg-[#34383c] hover:bg-[#454a50] px-3 py-1.5 rounded border border-[#aeb3b7]/30 transition-colors"
            >
              Register
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/engineers"
              className="px-2.5 py-1.5 rounded text-xs font-semibold uppercase tracking-wider text-white bg-[#7b2529]"
            >
              Hire
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-[#d1d4d6] hover:text-white hover:bg-[#34383c] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#101214] border-b border-[#34383c] px-4 pt-3 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2 pt-2 pb-3 border-b border-[#34383c]/60">
            <Link
              href="/engineers"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded text-xs font-bold uppercase tracking-wider text-white bg-[#7b2529] text-center"
            >
              <UserCheck className="w-4 h-4" />
              Find Engineer
            </Link>
            <Link
              href="/jobs"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded text-xs font-bold uppercase tracking-wider text-[#d1d4d6] bg-[#34383c] hover:text-white text-center"
            >
              <Briefcase className="w-4 h-4" />
              Find Work
            </Link>
          </div>

          <nav className="flex flex-col space-y-2 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded text-sm font-medium ${
                  pathname === link.href
                    ? "bg-[#34383c] text-white"
                    : "text-[#d1d4d6] hover:bg-[#17191b] hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="pt-4 border-t border-[#34383c] flex flex-col gap-2">
            <div className="flex gap-2">
              <Link
                href="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-1/2 text-center py-2 text-sm font-medium text-[#d1d4d6] bg-[#17191b] rounded border border-[#34383c]"
              >
                Log In
              </Link>
              <Link
                href="/register/contractor"
                onClick={() => setMobileMenuOpen(false)}
                className="w-1/2 text-center py-2 text-sm font-medium text-white bg-[#7b2529] rounded"
              >
                Join Free
              </Link>
            </div>
            <div className="pt-2 text-center">
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs text-[#aeb3b7] hover:text-white flex items-center justify-center gap-1"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Switch to Management Admin Console</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
