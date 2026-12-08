import { db } from "./index";
import {
  users,
  contractorProfiles,
  companyProfiles,
  jobs,
  bookings,
  timesheets,
  invoices,
  documents,
  documentAccessRequests,
  availabilityRecords,
  reviews,
} from "./schema";
import { sql } from "drizzle-orm";

export async function seedDatabase() {
  // Check if contractors already exist
  const existing = await db.select().from(contractorProfiles).limit(1);
  if (existing.length > 0) {
    return;
  }

  console.log("Seeding engineering marketplace database...");

  // 1. Users
  const [userDavid] = await db
    .insert(users)
    .values({
      name: "David Mitchell",
      email: "david.mitchell@engineeringexchange.co.uk",
      role: "contractor",
      phone: "+44 7700 900123",
      avatarUrl: "https://images.pexels.com/photos/16552856/pexels-photo-16552856.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    })
    .returning();

  const [userMichael] = await db
    .insert(users)
    .values({
      name: "Michael Turner",
      email: "michael.turner@engineeringexchange.co.uk",
      role: "contractor",
      phone: "+44 7700 900456",
      avatarUrl: "https://images.pexels.com/photos/7752839/pexels-photo-7752839.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    })
    .returning();

  const [userDaniel] = await db
    .insert(users)
    .values({
      name: "Daniel Foster",
      email: "daniel.foster@engineeringexchange.co.uk",
      role: "contractor",
      phone: "+44 7700 900789",
      avatarUrl: "https://images.pexels.com/photos/977374/pexels-photo-977374.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    })
    .returning();

  const [userSarah] = await db
    .insert(users)
    .values({
      name: "Sarah Jenkins",
      email: "sarah.jenkins@engineeringexchange.co.uk",
      role: "contractor",
      phone: "+44 7700 900234",
      avatarUrl: "https://images.pexels.com/photos/37090943/pexels-photo-37090943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    })
    .returning();

  const [userLiam] = await db
    .insert(users)
    .values({
      name: "Liam O'Connor",
      email: "liam.oconnor@engineeringexchange.co.uk",
      role: "contractor",
      phone: "+44 7700 900567",
      avatarUrl: "https://images.pexels.com/photos/31499725/pexels-photo-31499725.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    })
    .returning();

  const [userBritishSteel] = await db
    .insert(users)
    .values({
      name: "Graham Hughes",
      email: "g.hughes@britishsteel-demo.co.uk",
      role: "company",
      phone: "+44 1724 404040",
    })
    .returning();

  const [userApexPaper] = await db
    .insert(users)
    .values({
      name: "Keith Roberts",
      email: "k.roberts@apexpaper-demo.co.uk",
      role: "company",
      phone: "+44 161 872 3200",
    })
    .returning();

  // 2. Contractor Profiles
  const [profileDavid] = await db
    .insert(contractorProfiles)
    .values({
      userId: userDavid.id,
      fullName: "David Mitchell",
      profession: "Mechanical Maintenance Engineer",
      headline: "Senior Mechanical Fitter & Heavy Plant Specialist",
      bio: "Time-served mechanical maintenance engineer with over 14 years in heavy manufacturing and continuous steel processing. Expert in preventative overhauls, gearbox rebuilds, hydraulic systems, pneumatic lines, laser shaft alignment, and rapid-response breakdown troubleshooting. Experienced in leading planned shutdown teams under strict safety regimes.",
      experienceYears: 14,
      location: "Sheffield, South Yorkshire",
      postcode: "S9 2HQ",
      travelRadiusMiles: 65,
      verified: true,
      approvalStatus: "approved",
      hourlyRate: "35.00",
      shiftRate: "420.00",
      callOutRate: "60.00",
      weekendRate: "48.00",
      bankHolidayRate: "70.00",
      industries: ["Steelworks", "Heavy Manufacturing", "Industrial Maintenance", "Plant & Machinery"],
      skills: ["Hydraulics & Pneumatics", "Gearbox Overhaul", "Laser Alignment", "Fault Diagnosis", "Bearing Fitting", "Lifting & Rigging", "MIG/MMA Welding"],
      qualifications: ["NVQ Level 3 Mechanical Engineering Maintenance", "City & Guilds 2280", "CCNSG Safety Passport (Current)", "IOSH Managing Safely", "FLT Counterbalance & Telehandler"],
      insurancePolicy: "Hiscox Contractors Combined - £5,000,000 Public & Products Liability",
      insuranceExpiry: "2026-11-30",
      cscsCardNumber: "CCNSG-882910-UK",
      profileCompleteness: 100,
      rating: "4.9",
      reviewCount: 18,
      availabilityStatus: "Available",
      photoUrl: "https://images.pexels.com/photos/16552856/pexels-photo-16552856.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    })
    .returning();

  const [profileMichael] = await db
    .insert(contractorProfiles)
    .values({
      userId: userMichael.id,
      fullName: "Michael Turner",
      profession: "Electrical Engineer",
      headline: "Industrial Control Systems & LV/HV Distribution Technician",
      bio: "11 years of hands-on experience in manufacturing plant automation, switchgear maintenance, 3-phase motor drives, Siemens S7 PLC fault-finding, and variable speed drives (VFDs). Specialises in rapid diagnostics on continuous assembly lines and hazardous area electrical inspections.",
      experienceYears: 11,
      location: "Birmingham, West Midlands",
      postcode: "B24 9QR",
      travelRadiusMiles: 50,
      verified: true,
      approvalStatus: "approved",
      hourlyRate: "32.00",
      shiftRate: "385.00",
      callOutRate: "55.00",
      weekendRate: "45.00",
      bankHolidayRate: "65.00",
      industries: ["Industrial Maintenance", "Manufacturing", "Electrical Engineering", "Production Facilities"],
      skills: ["18th Edition Wiring Regs", "Siemens S7 PLC", "Variable Speed Drives", "Motor Control Centres (MCC)", "Inspection & Testing", "Instrumentation & Loop Checks"],
      qualifications: ["City & Guilds 2382-18 (18th Edition)", "City & Guilds 2391 Inspection & Testing", "CompEx Ex01-Ex04 Hazardous Areas", "CCNSG Safety Passport"],
      insurancePolicy: "Zurich UK Commercial Liability - £5,000,000 PL / £1,000,000 PI",
      insuranceExpiry: "2026-09-15",
      cscsCardNumber: "JIB-GOLD-748921",
      profileCompleteness: 95,
      rating: "4.8",
      reviewCount: 14,
      availabilityStatus: "Available from Monday",
      photoUrl: "https://images.pexels.com/photos/7752839/pexels-photo-7752839.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    })
    .returning();

  const [profileDaniel] = await db
    .insert(contractorProfiles)
    .values({
      userId: userDaniel.id,
      fullName: "Daniel Foster",
      profession: "Multi-Skilled Maintenance Engineer",
      headline: "Dual-Skilled Electromechanical Plant Specialist",
      bio: "16 years keeping continuous paper mills, converting machinery, and high-speed packaging plants running with minimal downtime. Mechanically biased with full 18th edition electrical certification. Vast experience with steam delivery, vacuum pumps, roll grinding, and automated conveyor systems.",
      experienceYears: 16,
      location: "Manchester, Greater Manchester",
      postcode: "M17 1ED",
      travelRadiusMiles: 60,
      verified: true,
      approvalStatus: "approved",
      hourlyRate: "38.00",
      shiftRate: "450.00",
      callOutRate: "65.00",
      weekendRate: "52.00",
      bankHolidayRate: "75.00",
      industries: ["Paper Mills", "Production Facilities", "Manufacturing", "Mechanical Engineering"],
      skills: ["Multi-Skilled Maintenance", "Steam Systems & Boilers", "Pump Rebuilds", "Allen-Bradley Rockwell", "Pneumatics & Hydraulics", "Preventative Maintenance (PPM)"],
      qualifications: ["HNC Mechanical & Electrical Engineering", "18th Edition IET Wiring Regulations", "BOAS Boiler Operation Accreditation", "CCNSG Passport to Safety"],
      insurancePolicy: "Aviva Specialist Contractors - £5,000,000 Liability",
      insuranceExpiry: "2026-10-10",
      cscsCardNumber: "ECITB-619203",
      profileCompleteness: 100,
      rating: "5.0",
      reviewCount: 22,
      availabilityStatus: "Booked until Friday",
      photoUrl: "https://images.pexels.com/photos/977374/pexels-photo-977374.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    })
    .returning();

  const [profileSarah] = await db
    .insert(contractorProfiles)
    .values({
      userId: userSarah.id,
      fullName: "Sarah Jenkins",
      profession: "Automation & Controls Engineer",
      headline: "SCADA, PLC Systems & Robotics Commissioning Engineer",
      bio: "Specialist controls engineer with 9 years commissioning automated robotic weld cells, beverage packaging machinery, and SCADA monitoring networks. Proficient in Rockwell Studio 5000, Omron Sysmac, and Beckhoff TwinCAT. Fast on-site turnaround for troubleshooting industrial network drops (Profibus, Profinet, EtherNet/IP).",
      experienceYears: 9,
      location: "Leeds, West Yorkshire",
      postcode: "LS10 1LJ",
      travelRadiusMiles: 75,
      verified: true,
      approvalStatus: "approved",
      hourlyRate: "42.00",
      shiftRate: "500.00",
      callOutRate: "70.00",
      weekendRate: "58.00",
      bankHolidayRate: "80.00",
      industries: ["Manufacturing", "Production Facilities", "Specialist Engineering", "Electrical Engineering"],
      skills: ["PLC Programming", "SCADA / HMI Design", "Safety Instrumented Systems (TÜV)", "Profinet / Modbus", "Industrial Robotics (KUKA / Fanuc)"],
      qualifications: ["BEng (Hons) Mechatronics & Automation", "TÜV Rheinland Functional Safety Engineer", "CCNSG Safety Passport"],
      insurancePolicy: "AXA Professional Indemnity & Public Liability - £5,000,000",
      insuranceExpiry: "2027-01-20",
      cscsCardNumber: "ECS-GOLD-990214",
      profileCompleteness: 90,
      rating: "4.9",
      reviewCount: 9,
      availabilityStatus: "Available",
      photoUrl: "https://images.pexels.com/photos/37090943/pexels-photo-37090943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    })
    .returning();

  const [profileLiam] = await db
    .insert(contractorProfiles)
    .values({
      userId: userLiam.id,
      fullName: "Liam O'Connor",
      profession: "Fabrication Specialist & Coded Welder",
      headline: "ASME IX & BS EN ISO 9606-1 Pressure Vessel Welder",
      bio: "12 years on heavy industrial fabrications, structural steel erection, and high-pressure steam pipework. Coded in TIG, MIG/MAG, and MMA processes across carbon steel, 316 stainless, and duplex alloys. Experienced in shutdown outage turnarounds and hot works permit compliance.",
      experienceYears: 12,
      location: "Scunthorpe, Lincolnshire",
      postcode: "DN16 1AL",
      travelRadiusMiles: 80,
      verified: true,
      approvalStatus: "approved",
      hourlyRate: "34.00",
      shiftRate: "410.00",
      callOutRate: "58.00",
      weekendRate: "46.00",
      bankHolidayRate: "68.00",
      industries: ["Fabrication", "Steelworks", "Plant & Machinery", "Specialist Engineering"],
      skills: ["Coded Welding (TIG / MMA)", "Pipe Fitting & Spool Fabrication", "NDT Preparation", "Structural Erection", "Oxy-Propane Cutting", "Rigging"],
      qualifications: ["BS EN ISO 9606-1 Coded Welder", "CCNSG Leading a Team Safely", "IPAF 3a/3b Mobile Elevated Work Platforms", "Confined Space Medium Risk (C&G 6150)"],
      insurancePolicy: "Simply Business Industrial Liability - £5,000,000",
      insuranceExpiry: "2026-08-30",
      cscsCardNumber: "CSCS-SKILLED-449102",
      profileCompleteness: 95,
      rating: "4.9",
      reviewCount: 16,
      availabilityStatus: "Available from Monday",
      photoUrl: "https://images.pexels.com/photos/31499725/pexels-photo-31499725.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    })
    .returning();

  // 3. Companies
  const [compBritishSteel] = await db
    .insert(companyProfiles)
    .values({
      userId: userBritishSteel.id,
      companyName: "British Steel Scunthorpe Works",
      industry: "Steelworks",
      location: "Scunthorpe, North Lincolnshire",
      siteAddress: "Brigg Road Works, Scunthorpe, DN16 1XA",
      contactPerson: "Graham Hughes (Plant Maintenance Manager)",
      contactPhone: "+44 1724 404040",
      description: "One of the UK's leading integrated steel manufacturing plants producing rail, wire rod, and structural sections. Site encompasses blast furnaces, continuous casting units, and rolling mills.",
      verified: true,
    })
    .returning();

  const [compApexPaper] = await db
    .insert(companyProfiles)
    .values({
      userId: userApexPaper.id,
      companyName: "Apex Paper & Packaging Mills Ltd",
      industry: "Paper Mills",
      location: "Trafford Park, Manchester",
      siteAddress: "Barton Dock Road, Trafford Park, Manchester, M17 1ED",
      contactPerson: "Keith Roberts (Site Engineering Superintendent)",
      contactPhone: "+44 161 872 3200",
      description: "24/7 continuous recycled corrugated paper production facility running high-speed paper machines, corrugators, and automated palletising lines.",
      verified: true,
    })
    .returning();

  const [compSevern] = await db
    .insert(companyProfiles)
    .values({
      companyName: "Severn Power & Process Engineering",
      industry: "Industrial Maintenance",
      location: "Newport, South Wales",
      siteAddress: "Nash Road Industrial Zone, Newport, NP18 2BU",
      contactPerson: "Rhiannon Davies (Shutdown Operations Lead)",
      contactPhone: "+44 1633 821900",
      description: "Specialist contractor managing statutory plant outages, turbine maintenance, and high-pressure steam distribution overhauls throughout the UK.",
      verified: true,
    })
    .returning();

  const [compNorthernPrecision] = await db
    .insert(companyProfiles)
    .values({
      companyName: "Northern Precision Machining & Assembly",
      industry: "Manufacturing",
      location: "Leeds, West Yorkshire",
      siteAddress: "Hunslet Engine Works, Leeds, LS10 1BL",
      contactPerson: "Marcus Vance (Works Director)",
      contactPhone: "+44 113 245 8899",
      description: "Tier-1 sub-contract machining and fabrication partner for rail, marine, and defence sectors, operating multi-axis CNC gantries and robotic cells.",
      verified: true,
    })
    .returning();

  // 4. Jobs
  const [job1] = await db
    .insert(jobs)
    .values({
      companyId: compNorthernPrecision.id,
      companyName: "Northern Precision Machining & Assembly",
      title: "Mechanical Maintenance Engineer",
      industry: "Manufacturing",
      location: "Leeds, West Yorkshire",
      postcode: "LS10 1BL",
      jobType: "Immediate",
      duration: "3 days",
      startDate: "Immediate",
      workingHours: "07:00 - 17:00 (10 hrs/day)",
      rateType: "hourly",
      rateAmount: "36.00",
      description: "Urgent mechanical maintenance contractor required for CNC machine tool breakdown diagnosis, slideway lubrication system repair, and spindle bearing replacement on 5-axis DMG Mori milling centres.",
      responsibilities: [
        "Investigate intermittent hydrostatic pressure drops on vertical machining centres",
        "Strip and inspect grease distribution manifolds and pneumatic actuators",
        "Replace worn linear guideway scrapers and assist OEM service team with dial-test alignment",
        "Ensure all lock-out tag-out (LOTO) protocols are strictly logged with site safety",
      ],
      requiredSkills: ["Mechanical maintenance", "Fault finding", "Hydraulics & Pneumatics", "Machine Tool Alignment"],
      requiredQualifications: ["NVQ Level 3 Mechanical Maintenance or City & Guilds equivalent", "CCNSG Safety Passport"],
      ppeRequirements: "Steel toecap boots, high-vis vest, safety glasses, cut-resistant gloves",
      inductionNotes: "Brief 20-min safety briefing at reception gate before commencing shift",
      status: "Open",
      applicationsCount: 4,
      deadline: "2026-04-15",
    })
    .returning();

  const [job2] = await db
    .insert(jobs)
    .values({
      companyId: compBritishSteel.id,
      companyName: "British Steel Scunthorpe Works",
      title: "Electrical Installation Engineer",
      industry: "Industrial Engineering",
      location: "Nottingham / Derby Region",
      postcode: "NG2 1AA",
      jobType: "Contract",
      duration: "2 weeks",
      startDate: "Next Monday",
      workingHours: "07:00 - 19:00 (12-hour shifts)",
      rateType: "hourly",
      rateAmount: "34.00",
      description: "Installation, containment erection, and cable pulling for new 400V Motor Control Centre (MCC) panel upgrades during planned line modification.",
      responsibilities: [
        "Fabricate heavy-duty cable tray and Unistrut containment runs",
        "Pull and gland SWA multicore armoured power and control cables up to 240mm²",
        "Terminate into ABB switchgear and emergency stop interlock circuits",
        "Perform pre-commissioning insulation resistance and continuity testing",
      ],
      requiredSkills: ["Electrical installation", "Industrial systems", "SWA Glanding", "Testing & Inspection"],
      requiredQualifications: ["18th Edition Wiring Regs (C&G 2382)", "JIB Gold Card or CCNSG"],
      ppeRequirements: "Flame retardant overalls, hard hat with chin strap, safety glasses, safety boots",
      inductionNotes: "Full plant induction required at main training centre on Monday 07:30",
      status: "Open",
      applicationsCount: 7,
      deadline: "2026-04-20",
    })
    .returning();

  const [job3] = await db
    .insert(jobs)
    .values({
      companyId: compApexPaper.id,
      companyName: "Apex Paper & Packaging Mills Ltd",
      title: "Multi-Skilled Maintenance Engineer",
      industry: "Paper Mills",
      location: "Manchester / Liverpool Region",
      postcode: "M17 1ED",
      jobType: "Short-Term",
      duration: "Short-term contract (4 weeks)",
      startDate: "Flexible",
      workingHours: "4-on-4-off 12hr continental shift pattern",
      rateType: "shift",
      rateAmount: "450.00",
      description: "Continuous cover required for paper machine wet-end and dry-end maintenance. Candidate will cover mechanical breakdown calls, pump seals, roll vacuum lines, and motor drive swap-outs.",
      responsibilities: [
        "Respond rapidly to line stoppages across forming, press and drying sections",
        "Repair mechanical packing seals and centrifugal stock pumps",
        "Inspect steam traps and condensate return valves",
        "Reset and fault-find invertor trips on high-speed rewinder drives",
      ],
      requiredSkills: ["Mechanical and electrical maintenance", "Centrifugal pumps", "Pneumatic circuits", "Shift handover logs"],
      requiredQualifications: ["Dual-skilled mechanical/electrical apprenticeship", "CCNSG Safety Passport"],
      ppeRequirements: "High-vis coat, hard hat, hearing protection (mandatory ear plugs/defenders), safety boots",
      inductionNotes: "Safety induction and wet area chemical hazard review on arrival",
      status: "Open",
      applicationsCount: 5,
      deadline: "2026-04-25",
    })
    .returning();

  const [job4] = await db
    .insert(jobs)
    .values({
      companyId: compBritishSteel.id,
      companyName: "British Steel Scunthorpe Works",
      title: "Heavy Mechanical Fitter - Rolling Mill Outage",
      industry: "Steelworks",
      location: "Scunthorpe, North Lincolnshire",
      postcode: "DN16 1XA",
      jobType: "Shutdown",
      duration: "10 days",
      startDate: "Immediate",
      workingHours: "12-hour night shifts (19:00 - 07:00)",
      rateType: "hourly",
      rateAmount: "38.50",
      description: "Specialist mechanical fitters needed for major 10-day section mill shutdown. Tasks include replacement of roughing stand roll chocks, heavy pinion couplings, hydraulic cylinder seals, and run-out table roller bearings.",
      responsibilities: [
        "Dismantle massive split-roller bearings using hydraulic pullers and induction heaters",
        "Align universal drive shafts and install replacement oil lubrication manifolds",
        "Rig heavy mill components alongside overhead crane operators",
        "Torque high-tensile foundation bolts to engineering drawings",
      ],
      requiredSkills: ["Heavy mechanical fitting", "Slinger / Signaller", "Bearing mounting & dismounting", "Hydraulics"],
      requiredQualifications: ["NVQ Level 3 in Engineering Maintenance", "CCNSG Safety Passport (Mandatory)"],
      ppeRequirements: "Flame resistant clothing, hard hat, ballistic eye protection, metatarsal safety boots",
      inductionNotes: "British Steel site safety passport check and breathalyser test prior to site access",
      status: "Open",
      applicationsCount: 11,
      deadline: "2026-04-12",
    })
    .returning();

  // 5. Bookings
  const [booking1] = await db
    .insert(bookings)
    .values({
      companyId: compBritishSteel.id,
      contractorId: profileDavid.id,
      companyName: "British Steel Scunthorpe Works",
      contractorName: "David Mitchell",
      jobTitle: "Mechanical Maintenance Engineer - Outage Team",
      siteAddress: "Brigg Road Works, Gate 4 Engineering Hub, Scunthorpe, DN16 1XA",
      siteContactName: "Graham Hughes",
      siteContactPhone: "+44 1724 404040",
      startDate: "2026-04-06",
      endDate: "2026-04-08",
      workingHours: "07:00 - 19:00 (12-hour shifts)",
      shiftDetails: "Day shift, 12 hours including 1 hour unpaid meal break",
      agreedRate: "35.00",
      rateType: "hourly",
      totalDays: 3,
      totalGrossAmount: "1155.00", // 3 days x 11 hrs x £35
      companyPlatformFee: "150.00", // £50/day x 3
      contractorServiceFee: "25.00",
      siteRules: "Strict 10mph speed limit. Full PPE mandatory at all times. Smoking prohibited except in marked shelters.",
      inductionRequirements: "Valid CCNSG card required on gate. Drug & alcohol testing at security.",
      ppeRequirements: "Hard hat, safety glasses, high-vis coat, cut-5 safety gloves, steel toecap boots with ankle support.",
      additionalInstructions: "Report to Gate 4 security reception at 06:45 on Monday for visitor badge allocation.",
      status: "In Progress",
    })
    .returning();

  const [booking2] = await db
    .insert(bookings)
    .values({
      companyId: compApexPaper.id,
      contractorId: profileDaniel.id,
      companyName: "Apex Paper & Packaging Mills Ltd",
      contractorName: "Daniel Foster",
      jobTitle: "Multi-Skilled Maintenance Cover",
      siteAddress: "Barton Dock Road, Trafford Park, Manchester, M17 1ED",
      siteContactName: "Keith Roberts",
      siteContactPhone: "+44 161 872 3200",
      startDate: "2026-03-23",
      endDate: "2026-03-27",
      workingHours: "06:00 - 18:00 (12-hour shifts)",
      shiftDetails: "Day shifts",
      agreedRate: "38.00",
      rateType: "hourly",
      totalDays: 5,
      totalGrossAmount: "2090.00", // 5 days x 11 hrs x £38
      companyPlatformFee: "250.00", // £50/day x 5
      contractorServiceFee: "25.00",
      siteRules: "Hi-vis and hearing protection in all production halls. Clean as you go.",
      inductionRequirements: "Paper mill safety induction on Monday morning.",
      ppeRequirements: "Standard PPE plus mandatory foam earplugs/ear defenders in Paper Machine hall.",
      additionalInstructions: "Parking available in contractor bays adjacent to engineering workshop.",
      status: "Completed",
    })
    .returning();

  // 6. Availability Records
  const today = new Date();
  const dateStrs: string[] = [];
  for (let i = -5; i < 25; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    dateStrs.push(d.toISOString().slice(0, 10));
  }

  for (const d of dateStrs) {
    let status = "available";
    let note = "Ready for deployment";
    if (d === "2026-04-06" || d === "2026-04-07" || d === "2026-04-08") {
      status = "booked";
      note = "Booked: British Steel Scunthorpe";
    } else if (d.endsWith("0") || d.endsWith("7")) {
      status = "unavailable";
      note = "Rest day / scheduled maintenance";
    }
    await db.insert(availabilityRecords).values({
      contractorId: profileDavid.id,
      date: d,
      status,
      bookingReference: status === "booked" ? "BK-BS-889" : undefined,
      note,
    });
  }

  // 7. Timesheets
  const [timesheet1] = await db
    .insert(timesheets)
    .values({
      bookingId: booking1.id,
      contractorId: profileDavid.id,
      contractorName: "David Mitchell",
      companyName: "British Steel Scunthorpe Works",
      jobReference: "JOB-BS-SCUN-01",
      siteAddress: "Brigg Road Works, Scunthorpe, DN16 1XA",
      workDate: "2026-04-06",
      startTime: "07:00",
      finishTime: "19:00",
      breakMinutes: 60,
      totalHours: "11.00",
      workDescription: "Conducted planned strip-down of primary hydraulic power pack on Stand 2. Replaced suction filter assemblies, replaced worn high-pressure flexible hoses, and bled hydraulic pilot lines. Verified relief valve set-point at 210 bar under supervisor observation.",
      additionalNotes: "All scrap hydraulic hose disposed of in contaminated waste skip as per environmental protocol.",
      status: "Awaiting Site Manager Approval",
      siteManagerName: "Graham Hughes",
      siteManagerSignature: "G. Hughes (Signed via Digital Tablet)",
    })
    .returning();

  const [timesheet2] = await db
    .insert(timesheets)
    .values({
      bookingId: booking2.id,
      contractorId: profileDaniel.id,
      contractorName: "Daniel Foster",
      companyName: "Apex Paper & Packaging Mills Ltd",
      jobReference: "JOB-APEX-TRF-04",
      siteAddress: "Barton Dock Road, Trafford Park, Manchester, M17 1ED",
      workDate: "2026-03-27",
      startTime: "06:00",
      finishTime: "18:00",
      breakMinutes: 60,
      totalHours: "11.00",
      workDescription: "Completed vacuum pump overhaul on Paper Machine #2 couch roll. Replaced mechanical seal assembly and re-packed drive bearings. Completed hot test run with zero vibration.",
      additionalNotes: "Handover signed by site lead Keith Roberts.",
      status: "Approved",
      siteManagerName: "Keith Roberts",
      siteManagerSignature: "K. Roberts (Verified Digital Signature)",
      approvedAt: new Date(),
    })
    .returning();

  // 8. Invoices
  await db.insert(invoices).values({
    invoiceNumber: "INV-2026-089",
    bookingId: booking2.id,
    timesheetId: timesheet2.id,
    companyName: "Apex Paper & Packaging Mills Ltd",
    contractorName: "Daniel Foster",
    issueDate: "2026-03-28",
    dueDate: "2026-04-11",
    grossAmount: "2090.00",
    companyHiringFee: "250.00", // £50/day x 5
    contractorServiceFee: "25.00",
    contractorPayout: "2065.00", // £2090 - £25
    status: "Payment Held", // 7-day holding period for issue resolution
    holdingReleaseDate: "2026-04-07",
    notes: "Payment received from client; currently in 7-day holding window for issue resolution before automatic release to contractor bank account.",
  });

  await db.insert(invoices).values({
    invoiceNumber: "INV-2026-074",
    bookingId: booking2.id,
    companyName: "Severn Power & Process Engineering",
    contractorName: "David Mitchell",
    issueDate: "2026-03-15",
    dueDate: "2026-03-29",
    grossAmount: "1155.00",
    companyHiringFee: "150.00",
    contractorServiceFee: "25.00",
    contractorPayout: "1130.00",
    status: "Payment Released",
    holdingReleaseDate: "2026-03-24",
    notes: "Funds successfully disbursed to contractor account via UK Faster Payments.",
  });

  // 9. Documents
  const [doc1] = await db
    .insert(documents)
    .values({
      contractorId: profileDavid.id,
      title: "CCNSG Safety Passport (National)",
      docType: "Training Certificate",
      fileName: "CCNSG_Safety_Passport_DavidMitchell.pdf",
      fileSize: "1.2 MB",
      expiryDate: "2028-05-14",
      verificationStatus: "Verified",
      isRestricted: true,
    })
    .returning();

  const [doc2] = await db
    .insert(documents)
    .values({
      contractorId: profileDavid.id,
      title: "Hiscox £5M Public & Products Liability Insurance",
      docType: "Insurance Document",
      fileName: "Hiscox_Liability_Certificate_2026.pdf",
      fileSize: "2.4 MB",
      expiryDate: "2026-11-30",
      verificationStatus: "Verified",
      isRestricted: true,
    })
    .returning();

  await db.insert(documents).values({
    contractorId: profileDavid.id,
    title: "City & Guilds NVQ Level 3 Mechanical Engineering Maintenance",
    docType: "Engineering Qualification",
    fileName: "CG_NVQ3_Mechanical_Maintenance.pdf",
    fileSize: "3.1 MB",
    expiryDate: "Lifetime Credential",
    verificationStatus: "Verified",
    isRestricted: true,
  });

  await db.insert(documents).values({
    contractorId: profileMichael.id,
    title: "City & Guilds 2382-18 18th Edition Wiring Regulations",
    docType: "Engineering Qualification",
    fileName: "18th_Edition_WiringRegs_MTurner.pdf",
    fileSize: "1.5 MB",
    expiryDate: "Lifetime Credential",
    verificationStatus: "Verified",
    isRestricted: true,
  });

  await db.insert(documents).values({
    contractorId: profileMichael.id,
    title: "CompEx Ex01-Ex04 Hazardous Areas Certification",
    docType: "Training Certificate",
    fileName: "CompEx_Ex01_Ex04_Hazardous.pdf",
    fileSize: "2.8 MB",
    expiryDate: "2027-04-18",
    verificationStatus: "Verified",
    isRestricted: true,
  });

  // 10. Document Access Requests
  await db.insert(documentAccessRequests).values({
    documentId: doc1.id,
    documentTitle: "CCNSG Safety Passport (National)",
    contractorId: profileDavid.id,
    companyId: compBritishSteel.id,
    companyName: "British Steel Scunthorpe Works",
    requesterName: "Graham Hughes (Plant Maintenance Manager)",
    reason: "Site health & safety compliance audit prior to rolling mill outage commencement",
    status: "Access Approved",
  });

  await db.insert(documentAccessRequests).values({
    documentId: doc2.id,
    documentTitle: "Hiscox £5M Public & Products Liability Insurance",
    contractorId: profileDavid.id,
    companyId: compNorthernPrecision.id,
    companyName: "Northern Precision Machining & Assembly",
    requesterName: "Marcus Vance (Works Director)",
    reason: "Subcontractor insurance verification for short-term CNC maintenance booking",
    status: "Access Requested",
  });

  // 11. Reviews
  await db.insert(reviews).values({
    contractorId: profileDavid.id,
    companyName: "British Steel Scunthorpe Works",
    reviewerName: "Graham Hughes",
    reviewerTitle: "Plant Maintenance Manager",
    rating: "5.0",
    jobContext: "Section Mill Planned Outage (12-hour shifts)",
    comment: "David is an exceptional mechanical engineer. Rebuilt two heavy mill pinion gearboxes ahead of schedule with zero safety incidents. Extremely thorough with torque checks and alignment logs. Will hire again without hesitation.",
    reviewDate: "March 2026",
  });

  await db.insert(reviews).values({
    contractorId: profileDavid.id,
    companyName: "Severn Power & Process Engineering",
    reviewerName: "Rhiannon Davies",
    reviewerTitle: "Shutdown Operations Lead",
    rating: "4.8",
    jobContext: "High-Pressure Hydraulic Valve Replacement",
    comment: "Punctual, fully equipped with calibrated specialist tooling, and carried out emergency repairs quickly. Clear communication throughout the breakdown.",
    reviewDate: "February 2026",
  });

  await db.insert(reviews).values({
    contractorId: profileDaniel.id,
    companyName: "Apex Paper & Packaging Mills Ltd",
    reviewerName: "Keith Roberts",
    reviewerTitle: "Site Engineering Superintendent",
    rating: "5.0",
    jobContext: "Paper Machine Wet-End Overhaul",
    comment: "Daniel kept our paper line operating through a critical weekend when our main vacuum pump failed. Dual-skilled ability meant he could troubleshoot both the mechanical seals and inverter drive signals without waiting for an electrician.",
    reviewDate: "March 2026",
  });

  console.log("Database seeded successfully!");
}
