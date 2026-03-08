"use client"

import { useState } from "react"
import { Droplets, Heart, BookOpen } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { PROJECTS } from "@/lib/mock-data"

const CATEGORY_ICON = {
  water: Droplets,
  medical: Heart,
  quran: BookOpen,
}

const CATEGORY_COLOR = {
  water: "bg-secondary text-secondary-foreground",
  medical: "bg-destructive/80 text-white",
  quran: "bg-primary text-primary-foreground",
}

export function DonationProgress() {
  const [selected, setSelected] = useState<string | null>(null)
  const active = PROJECTS.filter((p) => p.status === "active")

  return (
    <section id="projects" className="py-24 bg-muted/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Live Progress</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Active Projects — Help Us Reach the Goal
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-base leading-relaxed">
            These campaigns are live. Every donation moves the needle in real communities across Morocco.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {active.map((project) => {
            const pct = Math.round((project.raised / project.goal) * 100)
            const Icon = CATEGORY_ICON[project.category as keyof typeof CATEGORY_ICON]
            const colorClass = CATEGORY_COLOR[project.category as keyof typeof CATEGORY_COLOR]
            const isSelected = selected === project.id

            return (
              <div
                key={project.id}
                className={`bg-card rounded-2xl border p-6 transition-all duration-200 cursor-pointer
                  ${isSelected ? "border-primary shadow-lg shadow-primary/10 ring-1 ring-primary" : "border-border hover:border-primary/40 hover:shadow-md"}`}
                onClick={() => setSelected(isSelected ? null : project.id)}
              >
                {/* Category badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${colorClass}`}>
                    <Icon className="w-3.5 h-3.5" />
                    {project.category === "water" ? "Water Well" : project.category === "medical" ? "Medical Aid" : "Quran School"}
                  </div>
                  <span className="text-2xl font-bold font-serif text-primary">{pct}%</span>
                </div>

                <h3 className="font-semibold text-foreground text-base leading-snug mb-1">{project.name}</h3>
                <p className="text-xs text-muted-foreground mb-4">{project.location}</p>

                {/* Progress bar */}
                <div className="mb-3">
                  <Progress value={pct} className="h-2.5 bg-muted" />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-foreground">
                    {project.raised.toLocaleString()} MAD raised
                  </span>
                  <span className="text-muted-foreground">of {project.goal.toLocaleString()}</span>
                </div>

                {/* Expanded details */}
                {isSelected && (
                  <div className="mt-4 pt-4 border-t border-border space-y-2 text-sm">
                    <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>Beneficiaries: <strong className="text-foreground">{project.beneficiaries.toLocaleString()}</strong></span>
                      <span>·</span>
                      <span>Deadline: <strong className="text-foreground">{project.endDate}</strong></span>
                    </div>
                    <Button size="sm" className="w-full mt-2 bg-primary text-primary-foreground">
                      Donate to This Project
                    </Button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
