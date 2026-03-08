"use client"

import { useState } from "react"
import {
  BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts"
import { TrendingUp, TrendingDown, Download, FileText, DollarSign, Users, ArrowUpRight, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MONTHLY_DONATIONS, CATEGORY_BREAKDOWN } from "@/lib/mock-data"

const QUICK_ACTIONS = [
  { label: "Download Monthly Report", icon: Download, desc: "PDF — April 2025" },
  { label: "Export Donor List", icon: FileText, desc: "CSV export" },
  { label: "Generate Receipt", icon: FileText, desc: "For any donation" },
  { label: "Budget Overview", icon: DollarSign, desc: "FY 2025 Summary" },
]

export default function FinancePage() {
  const [activeAction, setActiveAction] = useState<number | null>(null)

  const totalRaised = MONTHLY_DONATIONS.reduce((s, m) => s + m.amount, 0)
  const lastMonth = MONTHLY_DONATIONS[MONTHLY_DONATIONS.length - 1].amount
  const prevMonth = MONTHLY_DONATIONS[MONTHLY_DONATIONS.length - 2].amount
  const growth = (((lastMonth - prevMonth) / prevMonth) * 100).toFixed(1)
  const isPositive = lastMonth > prevMonth

  return (
    <>


      <header className="flex items-center justify-between px-6 py-4 bg-background border-b border-border sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button className="lg:hidden text-muted-foreground" data-sidebar-toggle="true">
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-serif text-xl font-bold text-foreground">Finance Dashboard</h1>
            <p className="text-xs text-muted-foreground">Fiscal Year 2025</p>
          </div>
        </div>
        <Button size="sm" className="bg-primary text-primary-foreground gap-1.5">
          <Download className="w-4 h-4" />
          Export PDF
        </Button>
      </header>

      <main className="flex-1 px-6 py-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Raised YTD", value: "$" + (totalRaised / 1000).toFixed(0) + "K", change: "+18%", up: true, icon: TrendingUp },
            { label: "This Month", value: "$" + (lastMonth / 1000).toFixed(0) + "K", change: `${growth}%`, up: isPositive, icon: isPositive ? TrendingUp : TrendingDown },
            { label: "Active Donors", value: "892", change: "+48", up: true, icon: Users },
            { label: "Avg Donation", value: "$" + Math.round(totalRaised / 892).toLocaleString(), change: "+$12", up: true, icon: DollarSign },
          ].map((card) => {
            const Icon = card.icon
            return (
              <div key={card.label} className="bg-card border border-border rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-muted-foreground">{card.label}</span>
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${card.up ? "bg-emerald-100" : "bg-red-100"}`}>
                    <Icon className={`w-3.5 h-3.5 ${card.up ? "text-emerald-600" : "text-red-500"}`} />
                  </div>
                </div>
                <div className="font-serif text-2xl font-bold text-foreground mb-1">{card.value}</div>
                <div className={`flex items-center gap-1 text-xs font-semibold ${card.up ? "text-emerald-600" : "text-red-500"}`}>
                  <ArrowUpRight className="w-3 h-3" />
                  {card.change} vs last period
                </div>
              </div>
            )
          })}
        </div>

        {/* Charts row */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Monthly bar chart */}
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6">
            <h2 className="font-semibold text-foreground mb-1">Monthly Donations — 2025</h2>
            <p className="text-xs text-muted-foreground mb-5">Total amount raised per month in USD</p>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={MONTHLY_DONATIONS} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}K`} />
                <Tooltip
                  contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: "12px", fontSize: "12px" }}
                  formatter={(v: number) => [`$${v.toLocaleString()}`, "Donations"]}
                />
                <Bar dataKey="amount" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie chart */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h2 className="font-semibold text-foreground mb-1">Allocation by Programme</h2>
            <p className="text-xs text-muted-foreground mb-4">How funds are distributed</p>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={CATEGORY_BREAKDOWN} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {CATEGORY_BREAKDOWN.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => [`$${v.toLocaleString()}`, ""]} />
              </PieChart>
            </ResponsiveContainer>
            <ul className="space-y-2 mt-2">
              {CATEGORY_BREAKDOWN.map((item) => (
                <li key={item.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.fill }} />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="font-semibold text-foreground">${(item.value / 1000).toFixed(0)}K</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Donor trend area chart */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="font-semibold text-foreground mb-1">Donor Acquisition Trend</h2>
          <p className="text-xs text-muted-foreground mb-5">Number of unique donors per month</p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={MONTHLY_DONATIONS}>
              <defs>
                <linearGradient id="donorGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-secondary)" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="var(--color-secondary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "var(--color-muted-foreground)" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "var(--color-card)", border: "1px solid var(--color-border)", borderRadius: "12px", fontSize: "12px" }} />
              <Area type="monotone" dataKey="donors" stroke="var(--color-secondary)" strokeWidth={2} fill="url(#donorGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Quick Action Buttons */}
        <div className="bg-card border border-border rounded-2xl p-6">
          <h2 className="font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {QUICK_ACTIONS.map((action, i) => {
              const Icon = action.icon
              const isActive = activeAction === i
              return (
                <button
                  key={action.label}
                  onClick={() => setActiveAction(isActive ? null : i)}
                  className={`flex items-start gap-3 p-4 rounded-xl border text-left transition-all
                      ${isActive ? "border-primary bg-primary/5 shadow-sm" : "border-border hover:border-primary/40 hover:bg-muted/30"}`}
                >
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${isActive ? "bg-primary" : "bg-muted"}`}>
                    <Icon className={`w-4 h-4 ${isActive ? "text-primary-foreground" : "text-muted-foreground"}`} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground leading-snug">{action.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{action.desc}</div>
                  </div>
                </button>
              )
            })}
          </div>
          {activeAction !== null && (
            <div className="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/20 text-sm text-primary font-medium">
              Generating "{QUICK_ACTIONS[activeAction].label}"... (mock — file would download in production)
            </div>
          )}
        </div>
      </main>
    </>
  )
}
