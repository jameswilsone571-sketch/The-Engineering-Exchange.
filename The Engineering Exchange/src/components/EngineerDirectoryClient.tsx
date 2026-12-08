"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Filter,
  SlidersHorizontal,
  RotateCcw,
  LayoutGrid,
  List,
  ShieldCheck,
  MapPin,
  Clock,
  Briefcase,
  Lock,
  Calendar,
  X,
  ChevronDown,
} from "lucide-react";
import { EngineerCard, EngineerData } from "./EngineerCard";

interface EngineerDirectoryClientProps {
  initialEngineers: EngineerData[];
  initialParams?: {
    skill?: string;
    industry?: string;
    location?: string;
    availability?: string;
  };
}

export function EngineerDirectoryClient({
  initialEngineers,
  initialParams,
}: EngineerDirectoryClientProps) {
  const [skill, setSkill] = useState(initialParams?.skill || "");
  const [industry, setIndustry] = useState(initialParams?.industry || "All");
  const [location, setLocation] = useState(initialParams?.location || "");
  const [availability, setAvailability] = useState(initialParams?.availability || "All");
  const [maxRate, setMaxRate] = useState<number>(60);
  const [minExp, setMinExp] = useState<number>(0);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"rating" | "rate_asc" | "rate_desc" | "exp">("rating");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter logic
  const filteredEngineers = useMemo(() => {
    return initialEngineers
      .filter((eng) => {
        if (skill.trim()) {
          const s = skill.toLowerCase();
          const matchSkill = (eng.skills as string[])?.some((sk) => sk.toLowerCase().includes(s));
          const matchProf = eng.profession.toLowerCase().includes(s);
          const matchName = eng.fullName.toLowerCase().includes(s);
          if (!matchSkill && !matchProf && !matchName) return false;
        }

        if (industry !== "All") {
          const matchInd = (eng.industries as string[])?.some((ind) =>
            ind.toLowerCase().includes(industry.toLowerCase())
          );
          if (!matchInd) return false;
        }

        if (location.trim()) {
          const loc = location.toLowerCase();
          const matchLoc =
            eng.location.toLowerCase().includes(loc) || eng.postcode.toLowerCase().includes(loc);
          if (!matchLoc) return false;
        }

        if (availability !== "All") {
          if (!eng.availabilityStatus?.toLowerCase().includes(availability.toLowerCase())) {
            return false;
          }
        }

        if (Number(eng.hourlyRate) > maxRate) return false;
        if (eng.experienceYears < minExp) return false;
        if (verifiedOnly && !eng.verified) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "rate_asc") return Number(a.hourlyRate) - Number(b.hourlyRate);
        if (sortBy === "rate_desc") return Number(b.hourlyRate) - Number(a.hourlyRate);
        if (sortBy === "exp") return b.experienceYears - a.experienceYears;
        // Default rating
        return Number(b.rating || 0) - Number(a.rating || 0);
      });
  }, [initialEngineers, skill, industry, location, availability, maxRate, minExp, verifiedOnly, sortBy]);

  const resetFilters = () => {
    setSkill("");
    setIndustry("All");
    setLocation("");
    setAvailability("All");
    setMaxRate(60);
    setMinExp(0);
    setVerifiedOnly(false);
    setSortBy("rating");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Directory Page Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-[#aeb3b7]">
              Specialist Directory
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading mt-0.5">
              Find Engineering Talent Across the UK
            </h1>
            <p className="text-xs sm:text-sm text-[#aeb3b7] mt-1">
              Search qualified self-employed engineers available for immediate shifts, contracts, and outages.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 px-3 py-2 bg-[#17191b] border border-[#34383c] rounded text-xs text-white"
            >
              <Filter className="w-4 h-4 text-[#7b2529]" />
              <span>Filters</span>
            </button>
            <div className="hidden sm:flex items-center bg-[#17191b] border border-[#34383c] rounded-lg p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded ${
                  viewMode === "grid" ? "bg-[#34383c] text-white" : "text-[#aeb3b7] hover:text-white"
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded ${
                  viewMode === "list" ? "bg-[#34383c] text-white" : "text-[#aeb3b7] hover:text-white"
                }`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Results Count & Sort bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#34383c]/60 text-xs">
          <div className="text-[#d1d4d6]">
            Showing <strong className="text-white">{filteredEngineers.length}</strong> qualified engineers matching criteria
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[#aeb3b7]">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="bg-[#17191b] border border-[#34383c] text-white rounded px-2.5 py-1.5 text-xs focus:outline-none"
            >
              <option value="rating">Top Rated & Verified</option>
              <option value="rate_asc">Hourly Rate: Low to High</option>
              <option value="rate_desc">Hourly Rate: High to Low</option>
              <option value="exp">Experience: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* =====================================================================
            LEFT FILTERS PANEL (Desktop)
           ===================================================================== */}
        <div className="hidden lg:block lg:col-span-1 space-y-6 bg-[#17191b] p-6 rounded-xl border border-[#34383c] h-fit">
          <div className="flex items-center justify-between pb-3 border-b border-[#34383c]">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#7b2529]" />
              <h2 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                Filters & Criteria
              </h2>
            </div>
            <button
              onClick={resetFilters}
              className="text-[11px] text-[#aeb3b7] hover:text-white flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Profession / Skill Search */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1.5">
              Profession / Skills
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[#aeb3b7]" />
              <input
                type="text"
                value={skill}
                onChange={(e) => setSkill(e.target.value)}
                placeholder="e.g. Mechanical Fitter..."
                className="w-full bg-[#101214] border border-[#34383c] rounded pl-8 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
              />
            </div>
          </div>

          {/* Industry Filter */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1.5">
              Engineering Industry
            </label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
            >
              <option value="All">All Industries</option>
              <option value="Steelworks">Steelworks</option>
              <option value="Manufacturing">Manufacturing</option>
              <option value="Paper Mills">Paper Mills</option>
              <option value="Industrial Maintenance">Industrial Maintenance</option>
              <option value="Mechanical Engineering">Mechanical Engineering</option>
              <option value="Electrical Engineering">Electrical Engineering</option>
              <option value="Fabrication">Fabrication</option>
              <option value="Production Facilities">Production Facilities</option>
              <option value="Plant & Machinery">Plant & Machinery</option>
              <option value="Specialist Engineering">Specialist Engineering</option>
            </select>
          </div>

          {/* Location / Postcode */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1.5">
              UK Location / Postcode
            </label>
            <div className="relative">
              <MapPin className="w-3.5 h-3.5 absolute left-3 top-3 text-[#7b2529]" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Sheffield, M17, Leeds..."
                className="w-full bg-[#101214] border border-[#34383c] rounded pl-8 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
              />
            </div>
          </div>

          {/* Availability Filter */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1.5">
              Availability
            </label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
            >
              <option value="All">Any Status</option>
              <option value="Available">Available Now</option>
              <option value="Monday">Available from Monday</option>
            </select>
          </div>

          {/* Maximum Hourly Rate */}
          <div>
            <div className="flex justify-between text-[11px] font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1.5">
              <span>Max Hourly Rate</span>
              <span className="font-mono text-white">£{maxRate}/hr</span>
            </div>
            <input
              type="range"
              min={25}
              max={65}
              step={1}
              value={maxRate}
              onChange={(e) => setMaxRate(Number(e.target.value))}
              className="w-full accent-[#7b2529] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-[#aeb3b7]">
              <span>£25</span>
              <span>£45</span>
              <span>£65+</span>
            </div>
          </div>

          {/* Minimum Experience */}
          <div>
            <div className="flex justify-between text-[11px] font-semibold uppercase tracking-wider text-[#d1d4d6] mb-1.5">
              <span>Min Experience</span>
              <span className="font-mono text-white">{minExp} Years</span>
            </div>
            <input
              type="range"
              min={0}
              max={20}
              step={2}
              value={minExp}
              onChange={(e) => setMinExp(Number(e.target.value))}
              className="w-full accent-[#7b2529] cursor-pointer"
            />
          </div>

          {/* Verified Only toggle */}
          <div className="pt-2 border-t border-[#34383c]">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="rounded bg-[#101214] border-[#34383c] text-[#7b2529] focus:ring-0"
              />
              <span className="text-xs text-[#d1d4d6] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verified Profiles Only</span>
              </span>
            </label>
          </div>

          {/* Privacy Note */}
          <div className="bg-[#101214] p-3 rounded-lg border border-[#34383c] text-[11px] text-[#aeb3b7] space-y-1">
            <div className="flex items-center gap-1 text-amber-400 font-semibold">
              <Lock className="w-3.5 h-3.5" />
              <span>Strict Privacy Standard</span>
            </div>
            <p>
              Private documents and direct contacts require contractor approval before release.
            </p>
          </div>
        </div>

        {/* =====================================================================
            RIGHT RESULTS PANEL
           ===================================================================== */}
        <div className="lg:col-span-3">
          {filteredEngineers.length === 0 ? (
            <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-12 text-center space-y-4">
              <div className="w-12 h-12 bg-[#101214] rounded-full flex items-center justify-center mx-auto text-[#aeb3b7]">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">No Engineers Matched Your Filters</h3>
              <p className="text-xs text-[#aeb3b7] max-w-sm mx-auto">
                Try widening your search radius, resetting rate filters, or searching for broader skills.
              </p>
              <button
                onClick={resetFilters}
                className="px-4 py-2 bg-[#7b2529] text-white text-xs font-bold uppercase tracking-wider rounded"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div
              className={`grid gap-6 ${
                viewMode === "grid" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
              }`}
            >
              {filteredEngineers.map((engineer) => (
                <EngineerCard key={engineer.id} engineer={engineer} />
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex justify-end">
          <div className="bg-[#17191b] w-full max-w-sm p-6 overflow-y-auto space-y-5 border-l border-[#34383c]">
            <div className="flex items-center justify-between pb-3 border-b border-[#34383c]">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Filter Engineers
              </h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 text-[#aeb3b7] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs text-[#d1d4d6] mb-1">Profession / Skill</label>
              <input
                type="text"
                value={skill}
                onChange={(e) => setSkill(e.target.value)}
                className="w-full bg-[#101214] border border-[#34383c] rounded p-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs text-[#d1d4d6] mb-1">Industry</label>
              <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full bg-[#101214] border border-[#34383c] rounded p-2 text-xs text-white"
              >
                <option value="All">All Industries</option>
                <option value="Steelworks">Steelworks</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Paper Mills">Paper Mills</option>
                <option value="Industrial Maintenance">Industrial Maintenance</option>
              </select>
            </div>

            <div>
              <label className="block text-xs text-[#d1d4d6] mb-1">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-[#101214] border border-[#34383c] rounded p-2 text-xs text-white"
              />
            </div>

            <div className="pt-4 flex gap-2">
              <button
                onClick={resetFilters}
                className="w-1/2 py-2 text-xs text-[#aeb3b7] bg-[#101214] rounded border border-[#34383c]"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="w-1/2 py-2 text-xs font-bold text-white bg-[#7b2529] rounded"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
