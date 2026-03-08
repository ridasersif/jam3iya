"use client"

import { useState } from "react"
import { Heart, Search, Plus, CheckCircle, Clock, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MEDICAL_CASES } from "@/lib/mock-data"

const STATUS_CONFIG = {
  treated: { cls: "bg-emerald-100 text-emerald-700", icon: CheckCircle, label: "Treated" },
  pending: { cls: "bg-amber-100 text-amber-700", icon: Clock, label: "Pending" },
}

export default function MedicalPage() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<"all" | "treated" | "pending">("all")

  const filtered = MEDICAL_CASES.filter((c) => {
    const m = c.patient.toLowerCase().includes(search.toLowerCase()) || c.condition.toLowerCase().includes(search.toLowerCase()) || c.location.toLowerCase().includes(search.toLowerCase())
    return m && (filter === "all" || c.status === filter)
  })

  const totalCost = MEDICAL_CASES.reduce((s, c) => s + c.cost, 0)
  const treated = MEDICAL_CASES.filter((c) => c.status === "treated").length

  return (
    <>
      <header className="flex items-center justify-between px-6 py-4 bg-background border-b border-border sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button className="lg:hidden text-muted-foreground" data-sidebar-toggle="true">
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-serif text-xl font-bold text-foreground">Medical Aid Tracker</h1>
            <p className="text-xs text-muted-foreground">{MEDICAL_CASES.length} cases logged</p>
          </div>
        </div>
        <Button size="sm" className="bg-primary text-primary-foreground gap-1.5">
          <Plus className="w-4 h-4" />
          New Case
        </Button>
      </header>

      <main className="flex-1 px-6 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Cases", value: MEDICAL_CASES.length, color: "bg-red-100 text-red-600" },
            { label: "Treated", value: treated, color: "bg-emerald-100 text-emerald-700" },
            { label: "Pending", value: MEDICAL_CASES.length - treated, color: "bg-amber-100 text-amber-700" },
            { label: "Total Cost", value: "$" + totalCost.toLocaleString(), color: "bg-primary/15 text-primary" },
          ].map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-2xl p-4">
              <div className={`inline-flex items-center justify-center w-9 h-9 rounded-xl mb-2 ${s.color}`}>
                <Heart className="w-4 h-4" />
              </div>
              <div className="font-serif text-2xl font-bold text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search patient, condition, location..." className="pl-9 bg-card" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-2">
            {(["all", "treated", "pending"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all
                    ${filter === f ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Cases Table */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  {["Patient", "Age", "Condition", "Treatment", "Location", "Date", "Cost", "Status"].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((c) => {
                  const sc = STATUS_CONFIG[c.status as keyof typeof STATUS_CONFIG]
                  const Icon = sc.icon
                  return (
                    <tr key={c.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold text-xs flex-shrink-0">
                            {c.patient.charAt(0)}
                          </div>
                          <span className="font-medium text-foreground text-sm whitespace-nowrap">{c.patient}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-muted-foreground">{c.age}</td>
                      <td className="px-5 py-4 text-sm text-foreground font-medium">{c.condition}</td>
                      <td className="px-5 py-4 text-sm text-muted-foreground">{c.treatment}</td>
                      <td className="px-5 py-4 text-sm text-muted-foreground">{c.location}</td>
                      <td className="px-5 py-4 text-xs text-muted-foreground whitespace-nowrap">{c.date}</td>
                      <td className="px-5 py-4 text-sm font-semibold text-foreground">${c.cost}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${sc.cls}`}>
                          <Icon className="w-3 h-3" />
                          {sc.label}
                        </span>
                      </td>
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
