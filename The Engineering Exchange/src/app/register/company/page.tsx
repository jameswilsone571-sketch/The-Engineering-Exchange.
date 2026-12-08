"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Building2, ShieldCheck, CheckCircle2, ArrowRight } from "lucide-react";

export default function CompanyRegistrationPage() {
  const router = useRouter();
  const [companyName, setCompanyName] = useState("British Steel Scunthorpe Works");
  const [contactPerson, setContactPerson] = useState("Graham Hughes");
  const [contactPhone, setContactPhone] = useState("+44 1724 404040");
  const [email, setEmail] = useState("graham.hughes@scunthorpe-works.co.uk");
  const [location, setLocation] = useState("Scunthorpe, North Lincolnshire");
  const [siteAddress, setSiteAddress] = useState("Brigg Road Works, Scunthorpe, DN16 1XA");
  const [industry, setIndustry] = useState("Steelworks");
  const [description, setDescription] = useState(
    "Heavy industrial manufacturing plant producing continuous cast steel products and structural rail sections."
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/company/dashboard?welcome=true");
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#101214] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#17191b] border border-[#34383c] text-xs text-amber-400 font-mono mb-3">
            <Building2 className="w-3.5 h-3.5 text-[#7b2529]" />
            <span>Industrial Site & Hiring Account</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-heading">
            Register Engineering Company
          </h1>
          <p className="text-xs sm:text-sm text-[#aeb3b7] mt-1">
            Access pre-screened independent engineers for immediate breakdown response and planned outages.
          </p>
        </div>

        <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Company / Plant Name *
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
                  Industry Sector *
                </label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                >
                  <option value="Steelworks">Steelworks</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Paper Mills">Paper Mills</option>
                  <option value="Industrial Maintenance">Industrial Maintenance</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Fabrication">Fabrication</option>
                  <option value="Plant & Machinery">Plant & Machinery</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Site Contact Person *
                </label>
                <input
                  type="text"
                  required
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Contact Telephone *
                </label>
                <input
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Corporate / Site Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                  Town / Region *
                </label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                Full Site Delivery / Gate Address *
              </label>
              <input
                type="text"
                required
                value={siteAddress}
                onChange={(e) => setSiteAddress(e.target.value)}
                className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1">
                Facility Description / Operations
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
              />
            </div>

            <div className="bg-[#101214] p-3 rounded border border-[#34383c] text-xs text-[#aeb3b7] space-y-1">
              <span className="font-semibold text-white">Marketplace Terms:</span>
              <p>
                Companies pay £50 per person per day when hiring engineers through The Engineering Exchange. 
                Includes automated timesheet processing, digital site sign-off, and weekly consolidated invoicing.
              </p>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-[#34383c]">
              <Link href="/" className="text-xs text-[#aeb3b7] hover:text-white">
                Back to Homepage
              </Link>
              <button
                type="submit"
                disabled={loading}
                className="px-7 py-3 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-md disabled:opacity-50 flex items-center gap-2"
              >
                <span>{loading ? "Registering..." : "Create Company Account"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}
