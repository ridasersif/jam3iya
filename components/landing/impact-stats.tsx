"use client"

import { useEffect, useRef, useState } from "react"
import { Droplets, Heart, BookOpen, Users } from "lucide-react"

const STATS = [
  { icon: Droplets, value: 57, suffix: "+", label: "Wells Dug", sub: "Across 6 Moroccan regions", color: "text-secondary" },
  { icon: Heart, value: 3400, suffix: "+", label: "Patients Treated", sub: "Through free medical convoys", color: "text-red-500" },
  { icon: BookOpen, value: 214, suffix: "", label: "Quran Students", sub: "Currently enrolled", color: "text-primary" },
  { icon: Users, value: 11200, suffix: "+", label: "Total Beneficiaries", sub: "Lives changed since 2019", color: "text-secondary" },
]

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1800
          const steps = 60
          const increment = target / steps
          let current = 0
          const timer = setInterval(() => {
            current += increment
            if (current >= target) {
              setCount(target)
              clearInterval(timer)
            } else {
              setCount(Math.floor(current))
            }
          }, duration / steps)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <div ref={ref} className="font-serif text-4xl sm:text-5xl font-bold">
      {count >= 1000 ? (count / 1000).toFixed(count >= 10000 ? 1 : 1) + "K" : count}
      {suffix}
    </div>
  )
}

export function ImpactStats() {
  return (
    <section id="impact" className="py-24 bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Our Impact</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">
            Numbers That Speak for Themselves
          </h2>
          <p className="mt-4 text-background/60 max-w-xl mx-auto text-base leading-relaxed">
            Since our founding in 2019, Noor Foundation has grown into one of Morocco's
            most trusted grassroots charities.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="text-center group">
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-background/10 mb-4 ${stat.color}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <div className={`${stat.color} mb-1`}>
                  <Counter target={stat.value} suffix={stat.suffix} />
                </div>
                <h3 className="font-semibold text-background text-lg mb-1">{stat.label}</h3>
                <p className="text-background/50 text-sm">{stat.sub}</p>
              </div>
            )
          })}
        </div>

        {/* Decorative image row */}
        <div className="mt-20 grid grid-cols-3 gap-4 rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800&q=80"
            alt="Well digging in Atlas"
            className="w-full h-48 object-cover rounded-xl"
          />
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80"
            alt="Medical aid convoy"
            className="w-full h-48 object-cover rounded-xl"
          />
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
            alt="Quran class"
            className="w-full h-48 object-cover rounded-xl"
          />
        </div>
      </div>
    </section>
  )
}
