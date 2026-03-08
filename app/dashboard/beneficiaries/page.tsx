"use client"

import { useState } from "react"
import { Search, Users, Droplets, Heart, BookOpen, Menu } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Sidebar } from "@/components/dashboard/sidebar"

const BENEFICIARY_DATA = [
  { id: "b1", name: "Aït Benhaddou Community", region: "Souss-Massa", programme: "water", count: 320, date: "2024-03-10", notes: "Clean water access restored. New pump installed." },
  { id: "b2", name: "Tinghir Village Residents", region: "Draa-Tafilalet", programme: "water", count: 750, date: "2024-06-22", notes: "Second well drilled due to high demand." },
  { id: "b3", name: "Agadir Medical Camp Patients", region: "Souss-Massa", programme: "medical", count: 600, date: "2025-04-12", notes: "Free consultations, surgeries, medicine." },
  { id: "b4", name: "Marrakech Quran Students", region: "Marrakech-Safi", programme: "quran", count: 80, date: "2025-02-01", notes: "Currently memorising Quran — 2025 cohort." },
  { id: "b5", name: "Ifrane Quran Graduates", region: "Fès-Meknès", programme: "quran", count: 134, date: "2024-09-01", notes: "Full year programme completed." },
  { id: "b6", name: "Figuig Eye Camp Patients", region: "Oriental", programme: "medical", count: 150, date: "2025-05-10", notes: "Cataract surgeries and eye consultations." },
  { id: "b7", name: "Errachidia Solar Well Users", region: "Draa-Tafilalet", programme: "water", count: 900, date: "2025-01-20", notes: "Solar-powered pump serving 5 douars." },
  { id: "b8", name: "Zagora Families", region: "Draa-Tafilalet", programme: "water", count: 610, date: "2025-02-28", notes: "Deep well with storage tank installed." },
]

const PROG_CONFIG = {
  water: { icon: Droplets, cls: "bg-secondary/15 text-secondary", label: "Water" },
  medical: { icon: Heart, cls: "bg-red-100 text-red-600", label: "Medical" },
  quran: { icon: BookOpen, cls: "bg-primary/15 text-primary", label: "Quran" },
}

export default function BeneficiariesPage() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<"all" | "water" | "medical" | "quran">("all")

  const filtered = BENEFICIARY_DATA.filter((b) => {
    const m = b.name.toLowerCase().includes(search.toLowerCase()) || b.region.toLowerCase().includes(search.toLowerCase())
    return m && (filter === "all" || b.programme === filter)
  })

  const total = BENEFICIARY_DATA.reduce((s, b) => s + b.count, 0)

  return (
    <>
      <header className="flex items-center justify-between px-6 py-4 bg-background border-b border-border sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button className="lg:hidden text-muted-foreground" data-sidebar-toggle="true">
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-serif text-xl font-bold text-foreground">Beneficiaries</h1>
            <p className="text-xs text-muted-foreground">{total.toLocaleString()} people reached</p>
          </div>
        </div>
        <Button size="sm" className="bg-primary text-primary-foreground gap-1.5">
          <Users className="w-4 h-4" />
          Add Record
        </Button>
      </header>

      <main className="flex-1 px-6 py-6 space-y-6">
        {/* Summary */}
        <div className="grid grid-cols-3 gap-4">
          {(["water", "medical", "quran"] as const).map((prog) => {
            const cfg = PROG_CONFIG[prog]
            const Icon = cfg.icon
            const count = BENEFICIARY_DATA.filter((b) => b.programme === prog).reduce((s, b) => s + b.count, 0)
            return (
              <div key={prog} className="bg-card border border-border rounded-2xl p-4 flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.cls}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-serif text-xl font-bold text-foreground">{count.toLocaleString()}</div>
                  <div className="text-xs text-muted-foreground">{cfg.label} beneficiaries</div>
                </div>
              </div>
            )
          })}
        </div>
        ...

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search by name or region..." className="pl-9 bg-card" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-2">
            {(["all", "water", "medical", "quran"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all
                    ${filter === f ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Group</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Region</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Programme</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">People Reached</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((b) => {
                  const cfg = PROG_CONFIG[b.programme as keyof typeof PROG_CONFIG]
                  const Icon = cfg.icon
                  return (
                    <tr key={b.id} className="hover:bg-muted/20">
                      <td className="px-5 py-4 font-medium text-foreground text-sm">{b.name}</td>
                      <td className="px-5 py-4 text-sm text-muted-foreground">{b.region}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${cfg.cls}`}>
                          <Icon className="w-3 h-3" />
                          {cfg.label}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-bold text-foreground">{b.count.toLocaleString()}</span>
                        <span className="text-xs text-muted-foreground ml-1">people</span>
                      </td>
                      <td className="px-5 py-4 text-sm text-muted-foreground">{b.date}</td>
                      <td className="px-5 py-4 text-xs text-muted-foreground max-w-[200px] truncate">{b.notes}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </>
  )
}
