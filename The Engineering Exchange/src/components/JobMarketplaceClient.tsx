"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Filter,
  SlidersHorizontal,
  RotateCcw,
  Briefcase,
  MapPin,
  Clock,
  Calendar,
  Building,
  HardHat,
  X,
  ChevronRight,
  Plus,
} from "lucide-react";
import { JobCard, JobData } from "./JobCard";
import { PostJobModal } from "./PostJobModal";

interface JobMarketplaceClientProps {
  initialJobs: JobData[];
  initialParams?: {
    keyword?: string;
    industry?: string;
    location?: string;
    jobType?: string;
  };
}

export function JobMarketplaceClient({ initialJobs, initialParams }: JobMarketplaceClientProps) {
  const [keyword, setKeyword] = useState(initialParams?.keyword || "");
  const [industry, setIndustry] = useState(initialParams?.industry || "All");
  const [location, setLocation] = useState(initialParams?.location || "");
  const [jobType, setJobType] = useState(initialParams?.jobType || "All");
  const [postJobOpen, setPostJobOpen] = useState(false);

  const filteredJobs = useMemo(() => {
    return initialJobs.filter((job) => {
      if (keyword.trim()) {
        const kw = keyword.toLowerCase();
        const titleMatch = job.title.toLowerCase().includes(kw);
        const descMatch = job.description.toLowerCase().includes(kw);
        const skillsMatch = (job.requiredSkills as string[])?.some((sk) =>
          sk.toLowerCase().includes(kw)
        );
        if (!titleMatch && !descMatch && !skillsMatch) return false;
      }

      if (industry !== "All") {
        if (!job.industry.toLowerCase().includes(industry.toLowerCase())) return false;
      }

      if (location.trim()) {
        if (!job.location.toLowerCase().includes(location.toLowerCase())) return false;
      }

      if (jobType !== "All") {
        if (!job.jobType.toLowerCase().includes(jobType.toLowerCase())) return false;
      }

      return true;
    });
  }, [initialJobs, keyword, industry, location, jobType]);

  const resetFilters = () => {
    setKeyword("");
    setIndustry("All");
    setLocation("");
    setJobType("All");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-[#aeb3b7]">
            Contractor Marketplace
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading mt-0.5">
            Engineering Contracts & Outages
          </h1>
          <p className="text-xs sm:text-sm text-[#aeb3b7] mt-1">
            Browse verified opportunities from UK manufacturing plants, steelworks, and engineering facilities.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setPostJobOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Post a Vacancy</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-4 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-3 text-[#aeb3b7]" />
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search title, skills (e.g. PLC, CNC)..."
              className="w-full bg-[#101214] border border-[#34383c] rounded-lg pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
            />
          </div>

          <div>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full bg-[#101214] border border-[#34383c] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
            >
              <option value="All">All Industries</option>
              <option value="Steelworks">Steelworks</option>
              <option value="Manufacturing">Manufacturing</option>
              <option value="Paper Mills">Paper Mills</option>
              <option value="Industrial Maintenance">Industrial Maintenance</option>
              <option value="Industrial Engineering">Industrial Engineering</option>
            </select>
          </div>

          <div className="relative">
            <MapPin className="w-4 h-4 absolute left-3 top-3 text-[#7b2529]" />
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location (e.g. Leeds, Scunthorpe)..."
              className="w-full bg-[#101214] border border-[#34383c] rounded-lg pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
            />
          </div>

          <div>
            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              className="w-full bg-[#101214] border border-[#34383c] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
            >
              <option value="All">All Contract Types</option>
              <option value="Immediate">Immediate Breakdown</option>
              <option value="Contract">Contract</option>
              <option value="Short-Term">Short-Term Outage</option>
              <option value="Shutdown">Major Shutdown</option>
            </select>
          </div>

        </div>

        <div className="mt-3 pt-3 border-t border-[#34383c]/60 flex items-center justify-between text-xs text-[#aeb3b7]">
          <span>
            Found <strong className="text-white">{filteredJobs.length}</strong> active contracts
          </span>
          {(keyword || industry !== "All" || location || jobType !== "All") && (
            <button
              onClick={resetFilters}
              className="text-[#7b2529] hover:underline font-semibold flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Job Listings Grid */}
      {filteredJobs.length === 0 ? (
        <div className="bg-[#17191b] border border-[#34383c] rounded-xl p-12 text-center space-y-3">
          <Briefcase className="w-8 h-8 text-[#aeb3b7] mx-auto" />
          <h3 className="text-base font-bold text-white">No contracts found</h3>
          <p className="text-xs text-[#aeb3b7]">Try adjusting your search criteria or resetting filters.</p>
          <button
            onClick={resetFilters}
            className="px-4 py-2 bg-[#7b2529] text-white text-xs font-bold rounded"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}

      <PostJobModal
        isOpen={postJobOpen}
        onClose={() => setPostJobOpen(false)}
      />

    </div>
  );
}
