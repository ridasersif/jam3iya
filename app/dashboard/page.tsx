"use client"

import { useState } from "react"
import { Droplets, Heart, BookOpen, Users, TrendingUp, ArrowUpRight, FolderOpen, DollarSign, Menu } from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Sidebar } from "@/components/dashboard/sidebar"
import { STATS, MONTHLY_DONATIONS, PROJECTS } from "@/lib/mock-data"

const STAT_CARDS = [
  { label: "Wells Operational", value: STATS.wells, icon: Droplets, change: "+3 this quarter", color: "bg-secondary/15 text-secondary" },
  { label: "Patients Treated", value: STATS.medicalAid.toLocaleString(), icon: Heart, change: "+600 this month", color: "bg-red-100 text-red-600" },
  { label: "Quran Students", value: STATS.students, icon: BookOpen, change: "+12 enrolled", color: "bg-primary/15 text-primary" },
  { label: "Total Beneficiaries", value: (STATS.beneficiaries / 1000).toFixed(1) + "K", icon: Users, change: "+1.2K this year", color: "bg-amber-100 text-amber-600" },
  { label: "Total Donors", value: STATS.donorsTotal, icon: Users, change: "+48 this month", color: "bg-purple-100 text-purple-600" },
  { label: "Funds Raised", value: "$" + (STATS.fundsRaised / 1000).toFixed(0) + "K", icon: DollarSign, change: "+$61K this month", color: "bg-emerald-100 text-emerald-600" },
]

export default function DashboardPage() {
  return (
    <>
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-background border-b border-border sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button
            className="lg:hidden text-muted-foreground"
            data-sidebar-toggle="true"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-serif text-xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground text-xs">Welcome back, Super Admin</p>
          </div>
        </div>
        <div className="text-xs text-muted-foreground hidden sm:block">
          Last updated: {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 px-6 py-6 space-y-8">
        {/* Stat Cards */}
        <section>
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
            {STAT_CARDS.map((card) => {
              const Icon = card.icon
              return (
                <div key={card.label} className="bg-card border border-border rounded-2xl p-4 hover:shadow-md transition-shadow">
                  <div className={`inline-flex items-center justify-center w-9 h-9 rounded-xl mb-3 ${card.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="font-serif text-2xl font-bold text-foreground leading-none mb-1">{card.value}</div>
                  <div className="text-xs text-muted-foreground font-medium mb-2 leading-snug">{card.label}</div>
                  <div className="flex items-center gap-1 text-emerald-600 text-xs font-medium">
                    <TrendingUp className="w-3 h-3" />
                    {card.change}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Chart + Active Projects */}
        <section className="grid lg:grid-cols-5 gap-6">
          {/* Donations area chart */}
          <div className="lg:col-span-3 bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-semibold text-foreground">Donation Trends</h2>
                <p className="text-xs text-muted-foreground">Monthly donations — 2025</p>
              </div>
              <span className="flex items-center gap-1 text-emerald-600 text-sm font-semibold bg-emerald-50 px-2 py-1 rounded-lg">
                <ArrowUpRight className="w-3.5 h-3.5" />
                +18%
              </span>
            </div>
            <div className="h-[220px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MONTHLY_DONATIONS}>
                  <defs>
                    <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}K`} />
                  <Tooltip
                    contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: "12px", fontSize: "12px" }}
                    formatter={(v: number) => [`$${v.toLocaleString()}`, "Donations"]}
                  />
                  <Area type="monotone" dataKey="amount" stroke="var(--color-primary)" strokeWidth={2} fill="url(#colorAmt)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Active projects list */}
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-foreground">Active Projects</h2>
              <a href="/dashboard/projects" className="text-xs text-primary hover:underline flex items-center gap-1">
                View all <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
            <ul className="space-y-3">
              {PROJECTS.filter((p) => p.status === "active").map((p) => {
                const pct = Math.round((p.raised / p.goal) * 100)
                return (
                  <li key={p.id} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground truncate max-w-[180px]">{p.name}</span>
                      <span className="text-primary font-semibold text-xs">{pct}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="bg-card border border-border rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <FolderOpen className="w-5 h-5 text-primary" />
            <h2 className="font-semibold text-foreground">Recent Activity</h2>
          </div>
          <ul className="space-y-3">
            {[
              { time: "2 min ago", text: "New donation of $5,000 received from Al-Baraka Fund", dot: "bg-primary" },
              { time: "1 hr ago", text: "Well #w5 (Errachidia Solar Well) marked as operational", dot: "bg-secondary" },
              { time: "3 hr ago", text: "8 new medical cases registered in Figuig campaign", dot: "bg-red-400" },
              { time: "Yesterday", text: "Student Maryam Benali completed Juz 15 in Marrakech school", dot: "bg-primary" },
              { time: "2 days ago", text: "Monthly finance report generated for April 2025", dot: "bg-muted-foreground" },
            ].map((activity, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${activity.dot}`} />
                <div className="flex-1">
                  <p className="text-sm text-foreground">{activity.text}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}
