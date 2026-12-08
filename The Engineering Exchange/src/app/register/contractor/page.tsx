"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  HardHat,
  FileText,
  DollarSign,
  Calendar,
  Lock,
  User,
  Sparkles,
  MapPin,
  Clock,
  Briefcase,
  AlertCircle,
} from "lucide-react";

export default function ContractorRegistrationPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const totalSteps = 6;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Step 1: Account Details
  const [fullName, setFullName] = useState("David Mitchell");
  const [email, setEmail] = useState("d.mitchell.contractor@example.co.uk");
  const [phone, setPhone] = useState("+44 7700 900123");
  const [password, setPassword] = useState("********");
  const [location, setLocation] = useState("Sheffield, South Yorkshire");
  const [postcode, setPostcode] = useState("S9 2HQ");

  // Step 2: Professional Information
  const [profession, setProfession] = useState("Mechanical Maintenance Engineer");
  const [headline, setHeadline] = useState("Senior Mechanical Fitter & Heavy Plant Specialist");
  const [experienceYears, setExperienceYears] = useState(14);
  const [bio, setBio] = useState(
    "Time-served mechanical maintenance engineer with over 14 years in heavy manufacturing and continuous steel processing. Expert in preventative overhauls, gearbox rebuilds, hydraulic systems, laser shaft alignment, and rapid-response breakdown troubleshooting."
  );
  const [industries, setIndustries] = useState<string[]>([
    "Steelworks",
    "Heavy Manufacturing",
    "Industrial Maintenance",
  ]);

  // Step 3: Skills & Qualifications
  const [skills, setSkills] = useState<string[]>([
    "Hydraulics & Pneumatics",
    "Gearbox Overhaul",
    "Laser Alignment",
    "Fault Diagnosis",
    "Bearing Fitting",
  ]);
  const [newSkill, setNewSkill] = useState("");
  const [qualifications, setQualifications] = useState<string[]>([
    "NVQ Level 3 Mechanical Maintenance",
    "City & Guilds 2280",
    "CCNSG Safety Passport (Current)",
  ]);
  const [newQual, setNewQual] = useState("");
  const [insurancePolicy, setInsurancePolicy] = useState("Hiscox UK — £5,000,000 Public Liability");
  const [cscsCardNumber, setCscsCardNumber] = useState("CCNSG-882910-UK");

  // Step 4: Rates & Preferences
  const [hourlyRate, setHourlyRate] = useState("35.00");
  const [shiftRate, setShiftRate] = useState("420.00");
  const [callOutRate, setCallOutRate] = useState("60.00");
  const [weekendRate, setWeekendRate] = useState("48.00");
  const [bankHolidayRate, setBankHolidayRate] = useState("70.00");
  const [travelRadiusMiles, setTravelRadiusMiles] = useState(65);

  // Step 5: Availability
  const [availabilityStatus, setAvailabilityStatus] = useState("Available");

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (s: string) => {
    setSkills(skills.filter((item) => item !== s));
  };

  const addQual = () => {
    if (newQual.trim() && !qualifications.includes(newQual.trim())) {
      setQualifications([...qualifications, newQual.trim()]);
      setNewQual("");
    }
  };

  const removeQual = (q: string) => {
    setQualifications(qualifications.filter((item) => item !== q));
  };

  const toggleIndustry = (ind: string) => {
    if (industries.includes(ind)) {
      setIndustries(industries.filter((i) => i !== ind));
    } else {
      setIndustries([...industries, ind]);
    }
  };

  const handleSubmitProfile = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/contractors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          location,
          postcode,
          profession,
          headline,
          bio,
          experienceYears,
          travelRadiusMiles,
          hourlyRate,
          shiftRate,
          callOutRate,
          weekendRate,
          bankHolidayRate,
          industries,
          skills,
          qualifications,
          insurancePolicy,
          cscsCardNumber,
        }),
      });

      if (!res.ok) throw new Error("Failed to submit profile");
      router.push("/contractor/dashboard?registered=true");
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#101214] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Registration Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-600/40 text-emerald-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Launch Period: 100% Free Contractor Registration</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-white font-heading">
            Build Your Contractor Profile
          </h1>
          <p className="text-xs sm:text-sm text-[#aeb3b7] mt-1">
            Connect directly with UK manufacturing, steelworks, and engineering sites.
          </p>
        </div>

        {/* Step Progress Bar */}
        <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-4 sm:p-6 mb-8">
          <div className="flex items-center justify-between mb-3 text-xs">
            <span className="font-mono text-[#aeb3b7]">
              Step <strong className="text-white">{step}</strong> of {totalSteps}
            </span>
            <span className="font-semibold text-amber-400">
              {step === 1 && "Account Creation"}
              {step === 2 && "Professional Experience"}
              {step === 3 && "Skills & Certifications"}
              {step === 4 && "Rates & Preferences"}
              {step === 5 && "Availability"}
              {step === 6 && "Profile Preview & Submit"}
            </span>
          </div>

          <div className="w-full bg-[#101214] rounded-full h-2 overflow-hidden border border-[#34383c]">
            <div
              className="bg-[#7b2529] h-full transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-[#17191b] border border-[#34383c] rounded-2xl p-6 sm:p-8">
          
          {error && (
            <div className="mb-6 p-3 bg-red-950/60 border border-red-800 text-red-200 text-xs rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* STEP 1: Account Creation */}
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-white uppercase font-mono tracking-wider mb-2">
                Step 1: Account Credentials & Location
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Full Legal Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Mobile Number (for SMS shift alerts) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Account Password *
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Base Location (Town / City) *
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                  />
                </div>
              </div>

              <div className="p-3 bg-[#101214] rounded border border-[#34383c] text-[11px] text-[#aeb3b7]">
                Free registration: Contractors retain 100% control of their profiles and work directly with hiring clients.
              </div>
            </div>
          )}

          {/* STEP 2: Professional Information */}
          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-white uppercase font-mono tracking-wider mb-2">
                Step 2: Professional Information & Sites
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Engineering Profession *
                  </label>
                  <input
                    type="text"
                    required
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Years of Engineering Experience *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(Number(e.target.value))}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                  Profile Headline *
                </label>
                <input
                  type="text"
                  required
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                  Professional Biography & Site Experience *
                </label>
                <textarea
                  rows={4}
                  required
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-2">
                  Select Main Industrial Sectors
                </label>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Steelworks",
                    "Heavy Manufacturing",
                    "Paper Mills",
                    "Industrial Maintenance",
                    "Mechanical Engineering",
                    "Electrical Engineering",
                    "Fabrication",
                    "Production Facilities",
                    "Plant & Machinery",
                  ].map((ind) => (
                    <button
                      key={ind}
                      type="button"
                      onClick={() => toggleIndustry(ind)}
                      className={`px-3 py-1.5 rounded text-xs transition-colors ${
                        industries.includes(ind)
                          ? "bg-[#7b2529] text-white font-semibold"
                          : "bg-[#101214] text-[#aeb3b7] border border-[#34383c]"
                      }`}
                    >
                      {ind}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Skills & Qualifications */}
          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-white uppercase font-mono tracking-wider mb-2">
                Step 3: Skills, Certifications & Insurance
              </h2>

              {/* Skills */}
              <div>
                <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                  Engineering Skills
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add skill (e.g. Laser Alignment, Hydraulics)..."
                    className="flex-1 bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={addSkill}
                    className="px-4 py-2 bg-[#34383c] hover:bg-[#454a50] text-white text-xs font-bold rounded"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((s, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#101214] border border-[#34383c] text-xs text-[#d1d4d6]"
                    >
                      <span>{s}</span>
                      <button
                        type="button"
                        onClick={() => removeSkill(s)}
                        className="text-red-400 hover:text-red-300 font-bold"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Qualifications */}
              <div className="pt-3 border-t border-[#34383c]">
                <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                  Qualifications & Certificates
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newQual}
                    onChange={(e) => setNewQual(e.target.value)}
                    placeholder="Add credential (e.g. City & Guilds 2382, CCNSG)..."
                    className="flex-1 bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none"
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addQual();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={addQual}
                    className="px-4 py-2 bg-[#34383c] hover:bg-[#454a50] text-white text-xs font-bold rounded"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {qualifications.map((q, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#101214] border border-[#34383c] text-xs text-[#d1d4d6]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{q}</span>
                      <button
                        type="button"
                        onClick={() => removeQual(q)}
                        className="text-red-400 hover:text-red-300 font-bold ml-1"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Insurance */}
              <div className="pt-3 border-t border-[#34383c] grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Insurance Details
                  </label>
                  <input
                    type="text"
                    value={insurancePolicy}
                    onChange={(e) => setInsurancePolicy(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Safety Passport / CSCS Card Number
                  </label>
                  <input
                    type="text"
                    value={cscsCardNumber}
                    onChange={(e) => setCscsCardNumber(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Rates & Preferences */}
          {step === 4 && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-white uppercase font-mono tracking-wider mb-2">
                Step 4: Commercial Rates & Radius
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Standard Hourly Rate (£/hr) *
                  </label>
                  <input
                    type="number"
                    step="0.50"
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    12-Hour Shift Rate (£/shift) *
                  </label>
                  <input
                    type="number"
                    step="1.00"
                    value={shiftRate}
                    onChange={(e) => setShiftRate(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none focus:border-[#7b2529]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Emergency Call-Out (£/hr)
                  </label>
                  <input
                    type="number"
                    step="0.50"
                    value={callOutRate}
                    onChange={(e) => setCallOutRate(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Weekend Hourly Rate (£/hr)
                  </label>
                  <input
                    type="number"
                    step="0.50"
                    value={weekendRate}
                    onChange={(e) => setWeekendRate(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Bank Holiday Rate (£/hr)
                  </label>
                  <input
                    type="number"
                    step="0.50"
                    value={bankHolidayRate}
                    onChange={(e) => setBankHolidayRate(e.target.value)}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                    Travel Radius (Miles)
                  </label>
                  <input
                    type="number"
                    value={travelRadiusMiles}
                    onChange={(e) => setTravelRadiusMiles(Number(e.target.value))}
                    className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="bg-[#101214] p-3 rounded border border-[#34383c] text-xs text-[#aeb3b7]">
                * When paid through The Engineering Exchange invoice facility, a £25 service fee is deducted per processed invoice.
              </div>
            </div>
          )}

          {/* STEP 5: Availability */}
          {step === 5 && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-white uppercase font-mono tracking-wider mb-2">
                Step 5: Availability Status & Schedule
              </h2>

              <div>
                <label className="block text-xs font-semibold text-[#d1d4d6] uppercase tracking-wider mb-1">
                  Current Availability Status
                </label>
                <select
                  value={availabilityStatus}
                  onChange={(e) => setAvailabilityStatus(e.target.value)}
                  className="w-full bg-[#101214] border border-[#34383c] rounded px-3 py-2 text-xs text-white focus:outline-none"
                >
                  <option value="Available">Available Immediately for Shifts</option>
                  <option value="Available from Monday">Available from Next Monday</option>
                  <option value="Booked until Friday">Booked on Outage until Friday</option>
                  <option value="Unavailable">Temporarily Unavailable</option>
                </select>
              </div>

              <div className="bg-[#101214] p-4 rounded-xl border border-[#34383c] space-y-3">
                <span className="text-xs font-bold text-white uppercase tracking-wider block">
                  Calendar Sync Preferences
                </span>
                <p className="text-xs text-[#aeb3b7]">
                  You can synchronize your Google Calendar or Microsoft Outlook Calendar once your profile is approved.
                </p>
                <div className="flex gap-2">
                  <span className="px-2.5 py-1 rounded bg-[#17191b] border border-[#34383c] text-xs text-[#d1d4d6]">
                    Google Calendar (Planned Sync)
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#17191b] border border-[#34383c] text-xs text-[#d1d4d6]">
                    Outlook 365 (Planned Sync)
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: Profile Preview and Submission */}
          {step === 6 && (
            <div className="space-y-4">
              <h2 className="text-base font-bold text-white uppercase font-mono tracking-wider mb-2">
                Step 6: Review Profile & Submit for Verification
              </h2>

              <div className="bg-[#101214] border border-[#34383c] rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-[#34383c] pb-3">
                  <div>
                    <h3 className="text-base font-bold text-white">{fullName}</h3>
                    <p className="text-xs text-amber-400">{profession}</p>
                    <p className="text-xs text-[#aeb3b7]">{location} • {travelRadiusMiles} miles radius</p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-white font-mono">£{hourlyRate}/hr</span>
                    <span className="block text-[10px] text-[#aeb3b7]">£{shiftRate}/12h shift</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-[11px] font-bold text-[#aeb3b7] uppercase tracking-wider">Headline:</h4>
                  <p className="text-xs text-[#d1d4d6]">{headline}</p>
                </div>

                <div>
                  <h4 className="text-[11px] font-bold text-[#aeb3b7] uppercase tracking-wider">Core Skills:</h4>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {skills.map((s, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-[#17191b] border border-[#34383c] text-[#d1d4d6]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[11px] font-bold text-[#aeb3b7] uppercase tracking-wider">Qualifications:</h4>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {qualifications.map((q, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-[#17191b] border border-emerald-500/40 text-emerald-400">
                        {q}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-3 bg-[#101214] border border-[#34383c] rounded text-xs text-[#aeb3b7] space-y-1">
                <p className="font-semibold text-white">Verification Timeline:</p>
                <p>
                  Upon submission, our UK engineering compliance team reviews safety cards and qualifications within 24 hours. Your profile will be listed once approved.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div className="mt-8 pt-4 border-t border-[#34383c] flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#aeb3b7] hover:text-white"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous Step</span>
              </button>
            ) : (
              <Link
                href="/"
                className="text-xs text-[#aeb3b7] hover:text-white"
              >
                Cancel
              </Link>
            )}

            {step < totalSteps ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="flex items-center gap-1.5 px-6 py-2.5 bg-[#7b2529] hover:bg-[#922c31] text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-colors"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmitProfile}
                disabled={loading}
                className="flex items-center gap-1.5 px-7 py-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-lg disabled:opacity-50"
              >
                <span>{loading ? "Submitting..." : "Submit Profile for Approval"}</span>
                <CheckCircle2 className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
