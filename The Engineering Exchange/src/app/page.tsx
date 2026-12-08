import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Briefcase,
  Users,
  Search,
  Calendar,
  CreditCard,
  FileText,
  Clock,
  Building2,
  HardHat,
  ChevronRight,
  Sparkles,
  Lock,
  Layers,
  Wrench,
  Gauge,
  Cpu,
  Factory,
  Award,
} from "lucide-react";
import { HeroSearch } from "@/components/HeroSearch";
import { EngineerCard } from "@/components/EngineerCard";
import { JobCard } from "@/components/JobCard";
import { getFeaturedEngineers, getFeaturedJobs } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featuredEngineers = await getFeaturedEngineers();
  const featuredJobs = await getFeaturedJobs();

  return (
    <div className="flex flex-col min-h-screen bg-[#101214]">
      {/* =========================================================================
          SECTION 1: PREMIUM HERO AREA
         ========================================================================= */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden border-b border-[#34383c]">
        {/* Background Image with Dark Charcoal Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-bg.jpg"
            alt="British industrial engineering plant"
            fill
            priority
            className="object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/85 to-[#17191b]/90" />
          <div className="absolute inset-0 tech-grid-pattern opacity-40" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center sm:text-left flex flex-col items-center">
          
          {/* Brand Trust Statement Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#17191b]/90 border border-[#34383c] text-xs font-medium text-[#d1d4d6] shadow-md mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Built for the people who keep industry moving.</span>
            <span className="text-[#aeb3b7] hidden sm:inline">•</span>
            <span className="text-amber-400 hidden sm:inline">United Kingdom</span>
          </div>

          {/* Hero Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12] max-w-4xl text-center font-heading">
            The Right Engineer. The Right Job.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d1d4d6] to-[#aeb3b7]">
              Without the Wait.
            </span>
          </h1>

          {/* Supporting Text */}
          <p className="mt-5 text-sm sm:text-base lg:text-lg text-[#aeb3b7] max-w-2xl text-center leading-relaxed">
            Connecting UK engineering companies with qualified, experienced self-employed engineers. 
            Find the skills you need, discover new opportunities and keep industry moving.
          </p>

          {/* Hero CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-3.5 w-full sm:w-auto justify-center">
            <Link
              href="/engineers"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#7b2529] hover:bg-[#922c31] transition-all shadow-lg hover:shadow-red-900/30 text-center flex items-center justify-center gap-2 border border-[#7b2529]"
            >
              <Users className="w-4 h-4" />
              <span>Find an Engineer</span>
            </Link>
            <Link
              href="/jobs"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#17191b] hover:bg-[#34383c] transition-all border border-[#34383c] text-center flex items-center justify-center gap-2"
            >
              <Briefcase className="w-4 h-4 text-amber-400" />
              <span>Find Engineering Work</span>
            </Link>
          </div>

          {/* Embedded Industrial Search Interface */}
          <div className="mt-12 w-full max-w-5xl">
            <HeroSearch />
          </div>

          {/* Key Platform Stats Ribbon */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 w-full max-w-4xl pt-8 border-t border-[#34383c]/50 text-center">
            <div>
              <p className="text-xl sm:text-2xl font-black text-white font-mono">1,450+</p>
              <p className="text-[11px] text-[#aeb3b7] uppercase tracking-wider">Verified UK Engineers</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-white font-mono">480+</p>
              <p className="text-[11px] text-[#aeb3b7] uppercase tracking-wider">Industrial Facilities</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-white font-mono">£0</p>
              <p className="text-[11px] text-emerald-400 uppercase tracking-wider">Contractor Joining Fee</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-white font-mono">24/7</p>
              <p className="text-[11px] text-[#aeb3b7] uppercase tracking-wider">Outage & Breakdown Ready</p>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 2: TWO CLEAR USER PATHWAYS
         ========================================================================= */}
      <section className="py-20 bg-[#17191b] border-b border-[#34383c] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
              Two Dedicated Pathways
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1 font-heading">
              Built Specifically for UK Engineering Industry
            </h2>
            <p className="text-xs sm:text-sm text-[#aeb3b7] mt-2">
              Whether you manage an industrial facility or operate as a self-employed engineering professional, 
              The Engineering Exchange provides tailored tools for your workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Card 1: For Engineering Companies */}
            <div className="relative bg-[#101214] border border-[#34383c] hover:border-[#aeb3b7]/60 rounded-2xl overflow-hidden p-6 sm:p-8 flex flex-col justify-between group transition-all">
              <div className="relative h-48 sm:h-52 w-full rounded-xl overflow-hidden mb-6 border border-[#34383c]/50">
                <Image
                  src="/images/company-pathway.jpg"
                  alt="Industrial plant operations"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/60 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-[#7b2529] text-white">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-white">
                    For Engineering Companies
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 font-heading">
                  Find the Right Engineering Talent
                </h3>
                <p className="text-xs sm:text-sm text-[#aeb3b7] mb-6 leading-relaxed">
                  Search experienced, qualified engineers by skill, industry, location, availability and rate. 
                  Connect directly and arrange work through one professional platform.
                </p>

                <ul className="space-y-2.5 mb-8 text-xs text-[#d1d4d6]">
                  {[
                    "Search qualified engineers across the UK",
                    "Compare verified experience and transparent rates",
                    "Check real-time contractor availability calendars",
                    "Review qualifications & request insurance credentials",
                    "Arrange bookings with site rules & PPE requirements",
                    "Manage jobs and digital timesheet sign-offs",
                  ].map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#7b2529] flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#34383c] flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href="/engineers"
                  className="w-full sm:w-auto px-6 py-3 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2 text-center"
                >
                  <span>Find an Engineer</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/register/company"
                  className="w-full sm:w-auto px-5 py-3 text-xs font-medium text-[#d1d4d6] hover:text-white text-center"
                >
                  Register Company Profile
                </Link>
              </div>
            </div>

            {/* Card 2: For Contractors */}
            <div className="relative bg-[#101214] border border-[#34383c] hover:border-[#aeb3b7]/60 rounded-2xl overflow-hidden p-6 sm:p-8 flex flex-col justify-between group transition-all">
              <div className="relative h-48 sm:h-52 w-full rounded-xl overflow-hidden mb-6 border border-[#34383c]/50">
                <Image
                  src="/images/contractor-pathway.jpg"
                  alt="Skilled maintenance contractor"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/60 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <div className="p-2 rounded-lg bg-[#34383c] text-amber-400">
                    <HardHat className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-white">
                    For Self-Employed Engineers
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 font-heading">
                  Your Skills. More Opportunities.
                </h3>
                <p className="text-xs sm:text-sm text-[#aeb3b7] mb-6 leading-relaxed">
                  Create your professional engineering profile, showcase your qualifications, manage your 
                  availability and connect with companies looking for your expertise.
                </p>

                <ul className="space-y-2.5 mb-8 text-xs text-[#d1d4d6]">
                  {[
                    "Build your comprehensive contractor profile",
                    "Showcase industrial plant & site experience",
                    "Upload qualifications & safety passports securely",
                    "Set your hourly, 12h shift and call-out rates",
                    "Manage your live availability calendar",
                    "Discover engineering jobs & submit signed timesheets",
                  ].map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#34383c] flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href="/register/contractor"
                  className="w-full sm:w-auto px-6 py-3 bg-[#34383c] hover:bg-[#454a50] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-2 text-center border border-[#aeb3b7]/30"
                >
                  <span>Create Your Profile (Free)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/jobs"
                  className="w-full sm:w-auto px-5 py-3 text-xs font-medium text-[#d1d4d6] hover:text-white text-center"
                >
                  Browse Current Jobs
                </Link>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3: HOW THE PLATFORM WORKS
         ========================================================================= */}
      <section className="py-20 bg-[#101214] border-b border-[#34383c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#aeb3b7]">
              Simple & Transparent
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1 font-heading">
              How The Platform Works
            </h2>
            <p className="text-xs sm:text-sm text-[#aeb3b7] mt-2">
              A frictionless four-step workflow tailored for both hiring organisations and contractors.
            </p>
          </div>

          {/* Companies 4 Steps */}
          <div className="mb-14">
            <div className="flex items-center gap-2 mb-6">
              <span className="px-2.5 py-1 rounded bg-[#7b2529] text-white text-xs font-bold uppercase tracking-wider">
                For Companies
              </span>
              <h3 className="text-lg font-bold text-white">4 Steps to Deploy Engineering Talent</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Search",
                  desc: "Find engineers by skills, location, qualifications and availability.",
                  icon: Search,
                },
                {
                  step: "02",
                  title: "Connect",
                  desc: "Review profiles, check references, and contact suitable contractors.",
                  icon: Users,
                },
                {
                  step: "03",
                  title: "Book",
                  desc: "Confirm work details, site requirements, hours, rates, and PPE instructions.",
                  icon: Calendar,
                },
                {
                  step: "04",
                  title: "Complete",
                  desc: "Digitally approve timesheets on mobile and manage invoice release.",
                  icon: CreditCard,
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#17191b] border border-[#34383c] rounded-xl p-6 relative group hover:border-[#7b2529] transition-all"
                >
                  <span className="text-3xl font-black text-[#34383c] font-mono group-hover:text-[#7b2529]/40 transition-colors">
                    {item.step}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-[#101214] border border-[#34383c] flex items-center justify-center my-3 text-amber-400">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-1.5">{item.title}</h4>
                  <p className="text-xs text-[#aeb3b7] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Contractors 4 Steps */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="px-2.5 py-1 rounded bg-[#34383c] text-[#d1d4d6] text-xs font-bold uppercase tracking-wider">
                For Contractors
              </span>
              <h3 className="text-lg font-bold text-white">4 Steps to Maximise Your Opportunities</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Register",
                  desc: "Create an account and build a comprehensive professional profile.",
                  icon: FileText,
                },
                {
                  step: "02",
                  title: "Get Verified",
                  desc: "Submit qualifications and relevant documents for platform review.",
                  icon: ShieldCheck,
                },
                {
                  step: "03",
                  title: "Find Work",
                  desc: "Browse opportunities, receive direct bookings, and manage availability.",
                  icon: Briefcase,
                },
                {
                  step: "04",
                  title: "Get Paid",
                  desc: "Complete work, submit signed timesheets and track prompt payments.",
                  icon: CreditCard,
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#17191b] border border-[#34383c] rounded-xl p-6 relative group hover:border-emerald-500/50 transition-all"
                >
                  <span className="text-3xl font-black text-[#34383c] font-mono group-hover:text-emerald-500/30 transition-colors">
                    {item.step}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-[#101214] border border-[#34383c] flex items-center justify-center my-3 text-emerald-400">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-1.5">{item.title}</h4>
                  <p className="text-xs text-[#aeb3b7] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 4: FEATURED ENGINEERS
         ========================================================================= */}
      <section className="py-20 bg-[#17191b] border-b border-[#34383c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/30">
                  Demonstration Profiles
                </span>
                <span className="text-xs text-[#aeb3b7]">Sample Member Data</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading">
                Featured Engineering Contractors
              </h2>
              <p className="text-xs sm:text-sm text-[#aeb3b7] mt-1 max-w-xl">
                Experienced, qualified independent professionals ready for urgent breakdown response, 
                planned shutdown contracts, and specialist plant assignments.
              </p>
            </div>

            <Link
              href="/engineers"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#7b2529] hover:bg-[#922c31] transition-colors flex-shrink-0"
            >
              <span>Explore Engineer Directory</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Engineer Directory Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEngineers.map((engineer) => (
              <EngineerCard key={engineer.id} engineer={engineer} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/engineers"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-[#d1d4d6] bg-[#101214] hover:bg-[#34383c] hover:text-white border border-[#34383c] transition-all"
            >
              <span>View All 1,450+ Engineers Across UK</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 5: FEATURED ENGINEERING OPPORTUNITIES
         ========================================================================= */}
      <section className="py-20 bg-[#101214] border-b border-[#34383c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  Live Market Listings
                </span>
                <span className="text-xs text-[#aeb3b7]">Direct Company Postings</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading">
                Featured Engineering Opportunities
              </h2>
              <p className="text-xs sm:text-sm text-[#aeb3b7] mt-1 max-w-xl">
                Browse immediate, short-term and planned outage contracts posted by verified UK industrial sites.
              </p>
            </div>

            <Link
              href="/jobs"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-white bg-[#34383c] hover:bg-[#454a50] transition-colors border border-[#aeb3b7]/30 flex-shrink-0"
            >
              <span>View All Opportunities</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-[#d1d4d6] bg-[#17191b] hover:bg-[#34383c] hover:text-white border border-[#34383c] transition-all"
            >
              <span>Browse Full Job Marketplace</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 6: WHY THE ENGINEERING EXCHANGE?
         ========================================================================= */}
      <section className="py-20 bg-[#17191b] border-b border-[#34383c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-[#7b2529] font-bold">
              Built By Industry Specialists
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1 font-heading">
              A Better Way to Connect Engineering Talent with Industry
            </h2>
            <p className="text-xs sm:text-sm text-[#aeb3b7] mt-2">
              Unlike generic recruitment agencies or impersonal online job boards, The Engineering Exchange 
              is structured specifically around real manufacturing and industrial engineering requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Industry-Focused",
                desc: "Built specifically around engineering and industrial requirements. Tailored taxonomies for heavy machinery, steel, mills, and process plants.",
                icon: Factory,
              },
              {
                title: "Qualified Professionals",
                desc: "Profiles can include qualifications, certifications, experience and insurance information. Clear proof of competence before hiring.",
                icon: Award,
              },
              {
                title: "Faster Connections",
                desc: "Find suitable engineers without relying entirely on traditional recruitment agencies or long sales cycles. Direct B2B engagement.",
                icon: Clock,
              },
              {
                title: "Clear Availability",
                desc: "Understand when contractors are available and when they are already booked through real-time calendar syncing and color-coded badges.",
                icon: Calendar,
              },
              {
                title: "Professional Booking Process",
                desc: "Manage job details, site information, induction rules, timesheets and work confirmations through one integrated platform.",
                icon: FileText,
              },
              {
                title: "Built Around the Industry",
                desc: "Designed for real engineering environments, contractors and businesses. From PPE checklists to digital tablet site sign-offs.",
                icon: Wrench,
              },
            ].map((benefit, idx) => (
              <div
                key={idx}
                className="bg-[#101214] border border-[#34383c] rounded-xl p-6 hover:border-[#aeb3b7]/60 transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-[#17191b] border border-[#34383c] flex items-center justify-center text-[#7b2529] group-hover:text-amber-400 group-hover:border-amber-400/40 transition-colors mb-4">
                  <benefit.icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-xs text-[#aeb3b7] leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 7: TRUST AND VERIFICATION
         ========================================================================= */}
      <section className="py-20 bg-[#101214] border-b border-[#34383c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-96 h-96 bg-[#7b2529]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#101214] border border-[#34383c] text-xs text-amber-400 font-mono mb-4">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verification Framework</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading">
                Professional Profiles. Verified Information. Greater Confidence.
              </h2>

              <p className="text-xs sm:text-sm text-[#aeb3b7] mt-3 leading-relaxed">
                Verification processes designed to support confidence and transparency. We provide a rigorous 
                structure ensuring engineering credentials, insurances, and health & safety compliance are 
                authenticated while safeguarding contractor privacy.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Contractor account approval before directory listing",
                  "Qualification and certificate submission & review",
                  "Insurance document submission (£5M+ liability verification)",
                  "Secure document storage with encrypted credentials",
                  "Company access requests with mandatory contractor consent",
                  "Contractor approval before sharing restricted documents",
                  "Verified reviews and completed plant work history",
                  "Full audit log of site manager timesheet approvals",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#d1d4d6]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[#34383c] flex flex-wrap items-center gap-4">
                <Link
                  href="/engineers"
                  className="px-6 py-2.5 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors"
                >
                  Browse Verified Talent
                </Link>
                <Link
                  href="/register/contractor"
                  className="px-5 py-2.5 text-xs font-semibold text-[#d1d4d6] hover:text-white"
                >
                  Learn About Verification Requirements →
                </Link>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 8: INDUSTRIES WE SUPPORT
         ========================================================================= */}
      <section className="py-20 bg-[#17191b] border-b border-[#34383c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-[#aeb3b7]">
              Sector Coverage
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1 font-heading">
              Industries We Support Across the UK
            </h2>
            <p className="text-xs sm:text-sm text-[#aeb3b7] mt-2">
              From heavy steel rolling mills to high-speed paper converting and automated manufacturing facilities.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { name: "Steelworks", count: "180+ Engineers", icon: Factory },
              { name: "Manufacturing", count: "340+ Engineers", icon: Building2 },
              { name: "Paper Mills", count: "95+ Engineers", icon: Layers },
              { name: "Industrial Maintenance", count: "420+ Engineers", icon: Wrench },
              { name: "Mechanical Engineering", count: "510+ Engineers", icon: Gauge },
              { name: "Electrical Engineering", count: "390+ Engineers", icon: Cpu },
              { name: "Fabrication", count: "210+ Engineers", icon: HardHat },
              { name: "Production Facilities", count: "280+ Engineers", icon: Building2 },
              { name: "Plant & Machinery", count: "190+ Engineers", icon: Gauge },
              { name: "Specialist Engineering", count: "140+ Engineers", icon: Sparkles },
            ].map((ind, idx) => (
              <Link
                key={idx}
                href={`/engineers?industry=${encodeURIComponent(ind.name)}`}
                className="bg-[#101214] border border-[#34383c] hover:border-[#7b2529] rounded-xl p-4 text-center transition-all group flex flex-col items-center justify-center"
              >
                <div className="w-10 h-10 rounded-lg bg-[#17191b] border border-[#34383c] flex items-center justify-center text-[#d1d4d6] group-hover:text-amber-400 group-hover:scale-110 transition-all mb-2">
                  <ind.icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors">
                  {ind.name}
                </span>
                <span className="text-[10px] text-[#aeb3b7] mt-0.5">{ind.count}</span>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 9: FINAL CALL TO ACTION
         ========================================================================= */}
      <section className="py-24 bg-[#101214] border-b border-[#34383c] relative overflow-hidden">
        {/* Subtle technical background */}
        <div className="absolute inset-0 tech-grid-pattern opacity-30" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#101214]" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          
          <div className="relative w-20 h-20 mx-auto mb-6">
            <Image
              src="/images/logo.png"
              alt="The Engineering Exchange"
              fill
              sizes="80px"
              className="object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]"
            />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight font-heading">
            Keeping Industry Moving Starts with the Right Connection.
          </h2>

          <p className="mt-5 text-sm sm:text-base text-[#aeb3b7] max-w-2xl mx-auto leading-relaxed">
            Whether you need experienced engineering talent or want to find your next opportunity, 
            The Engineering Exchange brings the industry together.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/engineers"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#7b2529] hover:bg-[#922c31] transition-all shadow-lg border border-[#7b2529] flex items-center justify-center gap-2"
            >
              <Users className="w-4 h-4" />
              <span>Find Engineering Talent</span>
            </Link>
            <Link
              href="/register/contractor"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#34383c] hover:bg-[#454a50] transition-all border border-[#aeb3b7]/30 flex items-center justify-center gap-2"
            >
              <HardHat className="w-4 h-4 text-amber-400" />
              <span>Join as a Contractor (Free)</span>
            </Link>
          </div>

          <p className="mt-6 text-[11px] text-[#aeb3b7]">
            Transparent pricing • Direct B2B engagements • Electronic site sign-off
          </p>
        </div>
      </section>
    </div>
  );
}
