"use client"

import { useState } from "react"
import { Droplets, Heart, BookOpen, Plus, Search, Filter, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { PROJECTS } from "@/lib/mock-data"

const CATEGORY_CONFIG = {
  water: { icon: Droplets, label: "Water Well", cls: "bg-secondary/20 text-secondary border-secondary/30" },
  medical: { icon: Heart, label: "Medical Aid", cls: "bg-red-100 text-red-600 border-red-200" },
  quran: { icon: BookOpen, label: "Quran School", cls: "bg-primary/15 text-primary border-primary/25" },
}

const STATUS_CONFIG = {
  active: { cls: "bg-emerald-100 text-emerald-700", label: "Active" },
  completed: { cls: "bg-slate-100 text-slate-600", label: "Completed" },
  planned: { cls: "bg-amber-100 text-amber-700", label: "Planned" },
}

export default function ProjectsPage() {
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState<"all" | "water" | "medical" | "quran">("all")

  const filtered = PROJECTS.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.location.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === "all" || p.category === filter
    return matchSearch && matchFilter
  })

  return (
    <>
      <header className="flex items-center justify-between px-6 py-4 bg-background border-b border-border sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button className="lg:hidden text-muted-foreground" data-sidebar-toggle="true">
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-serif text-xl font-bold text-foreground">Projects</h1>
            <p className="text-xs text-muted-foreground">{PROJECTS.length} total projects</p>
          </div>
        </div>
        <Button size="sm" className="bg-primary text-primary-foreground gap-1.5">
          <Plus className="w-4 h-4" />
          New Project
        </Button>
      </header>

      <main className="flex-1 px-6 py-6">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search projects..."
              className="pl-9 bg-card"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {(["all", "water", "medical", "quran"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all capitalize
                    ${filter === f ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`}
              >
                {f === "all" ? "All Categories" : CATEGORY_CONFIG[f].label}
              </button>
            ))}
          </div>
        </div>

        {/* Project cards grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((project) => {
            const pct = Math.round((project.raised / project.goal) * 100)
            const cat = CATEGORY_CONFIG[project.category as keyof typeof CATEGORY_CONFIG]
            const status = STATUS_CONFIG[project.status as keyof typeof STATUS_CONFIG]
            const Icon = cat.icon

            return (
              <article key={project.id} className="bg-card border border-border rounded-2xl p-5 hover:shadow-lg transition-all group">
                <div className="flex items-start justify-between mb-3">
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${cat.cls}`}>
                    <Icon className="w-3 h-3" />
                    {cat.label}
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${status.cls}`}>
                    {status.label}
                  </span>
                </div>

                <h3 className="font-semibold text-foreground text-sm mb-1 leading-snug">{project.name}</h3>
                <p className="text-xs text-muted-foreground mb-3">{project.location}</p>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-2">{project.description}</p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{project.raised.toLocaleString()} MAD raised</span>
                    <span className="font-bold text-primary">{pct}%</span>
                  </div>
                  <Progress value={pct} className="h-1.5 bg-muted" />
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Goal: {project.goal.toLocaleString()} MAD</span>
                    <span>{project.beneficiaries.toLocaleString()} beneficiaries</span>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 text-xs h-8">View Details</Button>
                  {project.status === "active" && (
                    <Button size="sm" className="flex-1 text-xs h-8 bg-primary text-primary-foreground">Edit</Button>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-muted-foreground">
            <Filter className="w-8 h-8 mx-auto mb-3 opacity-40" />
            <p>No projects match your search.</p>
          </div>
        )}
      </main>
    </>
  )
}
