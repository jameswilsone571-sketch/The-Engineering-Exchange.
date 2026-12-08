"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Briefcase, Calendar, ChevronRight } from "lucide-react";

export function HeroSearch() {
  const router = useRouter();
  const [skill, setSkill] = useState("");
  const [industry, setIndustry] = useState("All");
  const [location, setLocation] = useState("");
  const [availability, setAvailability] = useState("All");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (skill) params.set("skill", skill);
    if (industry && industry !== "All") params.set("industry", industry);
    if (location) params.set("location", location);
    if (availability && availability !== "All") params.set("availability", availability);

    router.push(`/engineers?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="w-full bg-[#17191b]/95 backdrop-blur-md border border-[#34383c] rounded-2xl p-3 sm:p-4 shadow-2xl"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        
        {/* Field 1: Skill or Profession */}
        <div className="bg-[#101214] border border-[#34383c] rounded-xl px-3.5 py-2.5 focus-within:border-[#7b2529] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#aeb3b7]">
            Skill / Profession
          </label>
          <div className="flex items-center gap-2 mt-1">
            <Search className="w-4 h-4 text-[#7b2529] flex-shrink-0" />
            <input
              type="text"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              placeholder="e.g. Mechanical Fitter, 18th Ed..."
              className="w-full bg-transparent text-xs text-white placeholder-[#aeb3b7]/60 focus:outline-none"
            />
          </div>
        </div>

        {/* Field 2: Industry */}
        <div className="bg-[#101214] border border-[#34383c] rounded-xl px-3.5 py-2.5 focus-within:border-[#7b2529] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#aeb3b7]">
            Industry Sector
          </label>
          <div className="flex items-center gap-2 mt-1">
            <Briefcase className="w-4 h-4 text-[#7b2529] flex-shrink-0" />
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full bg-transparent text-xs text-white focus:outline-none cursor-pointer"
            >
              <option value="All" className="bg-[#101214]">All Industrial Sectors</option>
              <option value="Steelworks" className="bg-[#101214]">Steelworks</option>
              <option value="Manufacturing" className="bg-[#101214]">Manufacturing</option>
              <option value="Paper Mills" className="bg-[#101214]">Paper Mills</option>
              <option value="Industrial Maintenance" className="bg-[#101214]">Industrial Maintenance</option>
              <option value="Mechanical Engineering" className="bg-[#101214]">Mechanical Engineering</option>
              <option value="Electrical Engineering" className="bg-[#101214]">Electrical Engineering</option>
              <option value="Fabrication" className="bg-[#101214]">Fabrication</option>
              <option value="Production Facilities" className="bg-[#101214]">Production Facilities</option>
              <option value="Plant & Machinery" className="bg-[#101214]">Plant & Machinery</option>
              <option value="Specialist Engineering" className="bg-[#101214]">Specialist Engineering</option>
            </select>
          </div>
        </div>

        {/* Field 3: Location / Postcode */}
        <div className="bg-[#101214] border border-[#34383c] rounded-xl px-3.5 py-2.5 focus-within:border-[#7b2529] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#aeb3b7]">
            Location / Postcode
          </label>
          <div className="flex items-center gap-2 mt-1">
            <MapPin className="w-4 h-4 text-[#7b2529] flex-shrink-0" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Sheffield, M17, Yorkshire..."
              className="w-full bg-transparent text-xs text-white placeholder-[#aeb3b7]/60 focus:outline-none"
            />
          </div>
        </div>

        {/* Field 4: Availability */}
        <div className="bg-[#101214] border border-[#34383c] rounded-xl px-3.5 py-2.5 focus-within:border-[#7b2529] transition-colors">
          <label className="block text-[10px] font-bold uppercase tracking-wider text-[#aeb3b7]">
            Availability
          </label>
          <div className="flex items-center gap-2 mt-1">
            <Calendar className="w-4 h-4 text-[#7b2529] flex-shrink-0" />
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full bg-transparent text-xs text-white focus:outline-none cursor-pointer"
            >
              <option value="All" className="bg-[#101214]">Any Availability</option>
              <option value="Available" className="bg-[#101214]">Available Immediately</option>
              <option value="Monday" className="bg-[#101214]">Available from Monday</option>
            </select>
          </div>
        </div>

      </div>

      <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-[#34383c]/60">
        <div className="flex items-center gap-2 text-xs text-[#aeb3b7]">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>
            Popular: <button type="button" onClick={() => setSkill("Mechanical Maintenance")} className="text-[#d1d4d6] hover:underline">Mechanical Maintenance</button>,{" "}
            <button type="button" onClick={() => setSkill("18th Edition")} className="text-[#d1d4d6] hover:underline">18th Edition</button>,{" "}
            <button type="button" onClick={() => setSkill("Coded Welder")} className="text-[#d1d4d6] hover:underline">Coded Welder</button>
          </span>
        </div>

        <button
          type="submit"
          className="w-full sm:w-auto px-7 py-3 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
        >
          <span>Search Engineers</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
