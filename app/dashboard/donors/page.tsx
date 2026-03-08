"use client"

import { useState } from "react"
import { Search, UserPlus, Award, TrendingUp, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DONORS } from "@/lib/mock-data"

const TIER_CONFIG = {
  gold: { cls: "bg-yellow-100 text-yellow-700 border-yellow-200", icon: "★★★" },
  platinum: { cls: "bg-slate-100 text-slate-700 border-slate-200", icon: "★★★★" },
  silver: { cls: "bg-gray-100 text-gray-600 border-gray-200", icon: "★★" },
  bronze: { cls: "bg-orange-100 text-orange-700 border-orange-200", icon: "★" },
}

const FLAG: Record<string, string> = {
  Morocco: "🇲🇦", UAE: "🇦🇪", UK: "🇬🇧", "Saudi Arabia": "🇸🇦",
  France: "🇫🇷", Kuwait: "🇰🇼", Qatar: "🇶🇦",
}

export default function DonorsPage() {
  const [search, setSearch] = useState("")

  const filtered = DONORS.filter(
    (d) =>
      d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.country.toLowerCase().includes(search.toLowerCase())
  )

  const totalRaised = DONORS.reduce((sum, d) => sum + d.totalDonated, 0)

  return (
    <>
      <header className="flex items-center justify-between px-6 py-4 bg-background border-b border-border sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button className="lg:hidden text-muted-foreground" data-sidebar-toggle="true">
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-serif text-xl font-bold text-foreground">Donors</h1>
            <p className="text-xs text-muted-foreground">{DONORS.length} registered donors</p>
          </div>
        </div>
        <Button size="sm" className="bg-primary text-primary-foreground gap-1.5">
          <UserPlus className="w-4 h-4" />
          Add Donor
        </Button>
      </header>

      <main className="flex-1 px-6 py-6 space-y-6">
        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Donors", value: DONORS.length, icon: "👥" },
            { label: "Total Raised", value: "$" + (totalRaised / 1000).toFixed(0) + "K", icon: "💰" },
            { label: "Platinum Donors", value: DONORS.filter((d) => d.category === "platinum").length, icon: "⭐" },
            { label: "Countries", value: new Set(DONORS.map((d) => d.country)).size, icon: "🌍" },
          ].map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-2xl p-4">
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="font-serif text-2xl font-bold text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search donors..." className="pl-9 bg-card" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        {/* Donors table */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Donor</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Country</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Total Donated</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Donations</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Last Donation</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((donor) => {
                  const tier = TIER_CONFIG[donor.category as keyof typeof TIER_CONFIG]
                  return (
                    <tr key={donor.id} className="hover:bg-muted/20 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-sm">
                            {donor.name.charAt(0)}
                          </div>
                          <span className="font-medium text-foreground text-sm">{donor.name}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-muted-foreground">
                        {FLAG[donor.country] ?? ""} {donor.country}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                          <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                          ${donor.totalDonated.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-muted-foreground">{donor.donations}x</td>
                      <td className="px-5 py-4 text-sm text-muted-foreground">{donor.lastDonation}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${tier.cls} capitalize`}>
                          {tier.icon} {donor.category}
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
