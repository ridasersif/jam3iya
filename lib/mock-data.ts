// ──────────────────────────────────────────────────────────
//  Noor Foundation — Central Mock Data Store
// ──────────────────────────────────────────────────────────

export const STATS = {
  wells: 57,
  students: 214,
  beneficiaries: 11200,
  medicalAid: 3400,
  donorsTotal: 892,
  fundsRaised: 487000,
}

export const PROJECTS = [
  {
    id: "p1",
    name: "Atlas Mountain Wells — Phase III",
    category: "water",
    location: "Tinghir, Draa-Tafilalet",
    goal: 80000,
    raised: 62400,
    status: "active",
    startDate: "2025-01-15",
    endDate: "2025-09-30",
    description:
      "Drilling 12 deep wells in remote Atlas villages with no access to clean water.",
    beneficiaries: 1800,
  },
  {
    id: "p2",
    name: "Agadir Medical Convoy",
    category: "medical",
    location: "Agadir, Souss-Massa",
    goal: 35000,
    raised: 35000,
    status: "completed",
    startDate: "2025-03-01",
    endDate: "2025-03-15",
    description:
      "Free medical consultations, surgeries, and medicine distribution for 600 patients.",
    beneficiaries: 600,
  },
  {
    id: "p3",
    name: "Noor Quran School — Marrakech",
    category: "quran",
    location: "Marrakech, Marrakech-Safi",
    goal: 25000,
    raised: 18750,
    status: "active",
    startDate: "2025-02-01",
    endDate: "2025-12-31",
    description:
      "Full-year Quran memorisation program for 80 children aged 6–18.",
    beneficiaries: 80,
  },
  {
    id: "p4",
    name: "Tafilalt Valley Water Network",
    category: "water",
    location: "Errachidia, Draa-Tafilalet",
    goal: 55000,
    raised: 12000,
    status: "active",
    startDate: "2025-04-01",
    endDate: "2026-03-31",
    description:
      "Connecting 5 isolated douars to a central water pipeline with solar-powered pumps.",
    beneficiaries: 2400,
  },
  {
    id: "p5",
    name: "Figuig Eye Surgery Camp",
    category: "medical",
    location: "Figuig, Oriental",
    goal: 20000,
    raised: 9500,
    status: "active",
    startDate: "2025-05-10",
    endDate: "2025-07-10",
    description:
      "Cataract surgeries and ophthalmology consultations for the elderly.",
    beneficiaries: 150,
  },
  {
    id: "p6",
    name: "Ifrane Islamic Education Centre",
    category: "quran",
    location: "Ifrane, Fès-Meknès",
    goal: 40000,
    raised: 40000,
    status: "completed",
    startDate: "2024-09-01",
    endDate: "2025-06-30",
    description:
      "Construction and operation of a full Quran school serving 134 students.",
    beneficiaries: 134,
  },
]

export const WELLS = [
  { id: "w1", name: "Aït Benhaddou Well #1", region: "Souss-Massa", village: "Aït Benhaddou", depth: 42, status: "operational", drilledDate: "2024-03-10", beneficiaries: 320 },
  { id: "w2", name: "Tinghir Deep Well", region: "Draa-Tafilalet", village: "Tinghir Centre", depth: 68, status: "operational", drilledDate: "2024-06-22", beneficiaries: 750 },
  { id: "w3", name: "Ouarzazate Community Well", region: "Draa-Tafilalet", village: "Skoura", depth: 55, status: "operational", drilledDate: "2024-08-14", beneficiaries: 480 },
  { id: "w4", name: "Tata Valley Well", region: "Souss-Massa", village: "Tata", depth: 37, status: "maintenance", drilledDate: "2023-11-05", beneficiaries: 260 },
  { id: "w5", name: "Errachidia Solar Well", region: "Draa-Tafilalet", village: "Goulmima", depth: 74, status: "operational", drilledDate: "2025-01-20", beneficiaries: 900 },
  { id: "w6", name: "Zagora Sand Dune Well", region: "Draa-Tafilalet", village: "Zagora", depth: 61, status: "operational", drilledDate: "2025-02-28", beneficiaries: 610 },
  { id: "w7", name: "Midelt Plateau Well", region: "Draa-Tafilalet", village: "Aït Oufella", depth: 49, status: "planned", drilledDate: "2025-07-01", beneficiaries: 0 },
  { id: "w8", name: "Figuig Oasis Well", region: "Oriental", village: "Figuig", depth: 58, status: "operational", drilledDate: "2024-12-03", beneficiaries: 540 },
]

export const MEDICAL_CASES = [
  { id: "m1", patient: "Fatima Oujda", age: 67, condition: "Cataracts", treatment: "Surgery", date: "2025-04-12", location: "Agadir", status: "treated", cost: 1200 },
  { id: "m2", patient: "Mohammed Ait Ali", age: 45, condition: "Diabetes", treatment: "Medication + Follow-up", date: "2025-04-12", location: "Agadir", status: "treated", cost: 340 },
  { id: "m3", patient: "Khadija Benzine", age: 29, condition: "Prenatal Care", treatment: "Consultations", date: "2025-04-13", location: "Agadir", status: "treated", cost: 200 },
  { id: "m4", patient: "Youssef Talibi", age: 12, condition: "Dental", treatment: "Extraction + Filling", date: "2025-04-13", location: "Agadir", status: "treated", cost: 150 },
  { id: "m5", patient: "Amina Rachidi", age: 72, condition: "Hypertension", treatment: "Medication", date: "2025-04-14", location: "Agadir", status: "treated", cost: 180 },
  { id: "m6", patient: "Hassan Moukhliss", age: 55, condition: "Knee Arthritis", treatment: "Physiotherapy", date: "2025-04-14", location: "Agadir", status: "treated", cost: 300 },
  { id: "m7", patient: "Zainab Filali", age: 38, condition: "Anaemia", treatment: "Iron Supplementation", date: "2025-05-20", location: "Figuig", status: "pending", cost: 120 },
  { id: "m8", patient: "Omar Benchekroun", age: 61, condition: "Cataracts", treatment: "Surgery", date: "2025-05-21", location: "Figuig", status: "pending", cost: 1200 },
]

export const STUDENTS = [
  { id: "s1", name: "Youssef Al-Fassi", age: 10, school: "Marrakech", juzDone: 8, attendance: 94, enrolled: "2025-02-01", status: "active" },
  { id: "s2", name: "Maryam Benali", age: 13, school: "Marrakech", juzDone: 15, attendance: 98, enrolled: "2025-02-01", status: "active" },
  { id: "s3", name: "Ibrahim Tazi", age: 9, school: "Marrakech", juzDone: 4, attendance: 88, enrolled: "2025-02-01", status: "active" },
  { id: "s4", name: "Aisha El-Mansouri", age: 14, school: "Ifrane", juzDone: 30, attendance: 99, enrolled: "2024-09-01", status: "graduated" },
  { id: "s5", name: "Hamza Ouali", age: 11, school: "Marrakech", juzDone: 11, attendance: 91, enrolled: "2025-02-01", status: "active" },
  { id: "s6", name: "Sara Chakir", age: 12, school: "Ifrane", juzDone: 22, attendance: 96, enrolled: "2024-09-01", status: "active" },
  { id: "s7", name: "Khalid Raiss", age: 8, school: "Marrakech", juzDone: 2, attendance: 82, enrolled: "2025-02-01", status: "active" },
  { id: "s8", name: "Nour Bensouda", age: 15, school: "Ifrane", juzDone: 28, attendance: 97, enrolled: "2024-09-01", status: "active" },
]

export const DONORS = [
  { id: "d1", name: "Mohammed Al-Fassi", country: "Morocco", totalDonated: 15000, donations: 4, lastDonation: "2025-04-01", category: "platinum" },
  { id: "d2", name: "Khalid Rahman Foundation", country: "UAE", totalDonated: 50000, donations: 2, lastDonation: "2025-03-15", category: "gold" },
  { id: "d3", name: "Amina & Youssef Trust", country: "UK", totalDonated: 8500, donations: 6, lastDonation: "2025-04-20", category: "silver" },
  { id: "d4", name: "Hassan Cheikh", country: "Saudi Arabia", totalDonated: 22000, donations: 3, lastDonation: "2025-02-28", category: "gold" },
  { id: "d5", name: "Nour Charity Group", country: "France", totalDonated: 4200, donations: 8, lastDonation: "2025-05-01", category: "silver" },
  { id: "d6", name: "Ibrahim Al-Otaibi", country: "Kuwait", totalDonated: 30000, donations: 1, lastDonation: "2025-01-10", category: "platinum" },
  { id: "d7", name: "Fatima Zahra Society", country: "Morocco", totalDonated: 2800, donations: 12, lastDonation: "2025-05-03", category: "bronze" },
  { id: "d8", name: "Al-Baraka Fund", country: "Qatar", totalDonated: 75000, donations: 2, lastDonation: "2025-04-10", category: "gold" },
]

export const MONTHLY_DONATIONS = [
  { month: "Jan", amount: 28000, donors: 68 },
  { month: "Feb", amount: 35000, donors: 84 },
  { month: "Mar", amount: 52000, donors: 112 },
  { month: "Apr", amount: 44000, donors: 98 },
  { month: "May", amount: 61000, donors: 137 },
  { month: "Jun", amount: 38000, donors: 89 },
  { month: "Jul", amount: 29000, donors: 72 },
  { month: "Aug", amount: 41000, donors: 95 },
  { month: "Sep", amount: 55000, donors: 123 },
  { month: "Oct", amount: 47000, donors: 105 },
  { month: "Nov", amount: 63000, donors: 142 },
  { month: "Dec", amount: 72000, donors: 167 },
]

export const CATEGORY_BREAKDOWN = [
  { name: "Water Wells", value: 195000, fill: "var(--color-chart-1)" },
  { name: "Medical Aid", value: 142000, fill: "var(--color-chart-2)" },
  { name: "Quran Schools", value: 98000, fill: "var(--color-chart-3)" },
  { name: "Operations", value: 52000, fill: "var(--color-chart-5)" },
]

export const TESTIMONIALS = [
  {
    name: "Saïd Amrani",
    location: "Tinghir, Morocco",
    quote: "Before Noor Foundation dug the well, my children walked 5 km every morning for water. Now they can go to school.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
  },
  {
    name: "Khadija Oumlil",
    location: "Agadir, Morocco",
    quote: "The free medical convoy saved my husband's eyesight. We had no money for surgery. Alhamdulillah for Noor.",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop&crop=face",
  },
  {
    name: "Sheikh Moussa",
    location: "Ifrane, Morocco",
    quote: "Our Quran school now has 80 students memorising the entire Quran. This generation will carry the light of knowledge.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
  },
]
