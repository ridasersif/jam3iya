"use client"

import { useState, useEffect, useRef } from "react"
import { Droplets, Plus, Search, CheckCircle, Clock, AlertTriangle, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { WELLS } from "@/lib/mock-data"
import mapboxgl from "mapbox-gl"
import "mapbox-gl/dist/mapbox-gl.css"

// Set Mapbox access token
mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN || ""

const STATUS_CONFIG = {
  operational: { icon: CheckCircle, cls: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-500", label: "Operational" },
  maintenance: { icon: AlertTriangle, cls: "bg-amber-100 text-amber-700", dot: "bg-amber-500", label: "Maintenance" },
  planned: { icon: Clock, cls: "bg-slate-100 text-slate-600", dot: "bg-slate-400", label: "Planned" },
}

// Well coordinates in Morocco [longitude, latitude]
const WELL_COORDINATES: Record<string, [number, number]> = {
  w1: [-7.13, 31.045], // Aït Benhaddou
  w2: [-5.534, 31.516], // Tinghir
  w3: [-6.657, 31.062], // Skoura
  w4: [-7.973, 29.743], // Tata
  w5: [-4.956, 31.688], // Goulmima
  w6: [-5.842, 30.33], // Zagora
  w7: [-4.735, 32.685], // Midelt
  w8: [-1.229, 32.112], // Figuig
}

export default function WellsPage() {
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<"all" | "operational" | "maintenance" | "planned">("all")
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<mapboxgl.Map | null>(null)
  const markersRef = useRef<Record<string, mapboxgl.Marker>>({})

  const filtered = WELLS.filter((w) => {
    const m = w.name.toLowerCase().includes(search.toLowerCase()) || w.village.toLowerCase().includes(search.toLowerCase()) || w.region.toLowerCase().includes(search.toLowerCase())
    return m && (statusFilter === "all" || w.status === statusFilter)
  })

  const selectedWell = WELLS.find((w) => w.id === selected)
  const operational = WELLS.filter((w) => w.status === "operational").length
  const totalBeneficiaries = WELLS.reduce((s, w) => s + w.beneficiaries, 0)

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return

    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/light-v11",
      center: [-7.0926, 31.7917], // Center of Morocco
      zoom: 5.5,
    })

    mapRef.current.addControl(new mapboxgl.NavigationControl(), "top-right")

    return () => {
      mapRef.current?.remove()
    }
  }, [])

  // Sync Markers
  useEffect(() => {
    if (!mapRef.current) return

    // Clear existing markers
    Object.values(markersRef.current).forEach((m) => m.remove())
    markersRef.current = {}

    filtered.forEach((well) => {
      const coords = WELL_COORDINATES[well.id]
      if (!coords) return

      const el = document.createElement("div")
      el.className = `w-4 h-4 rounded-full border-2 border-white shadow-lg cursor-pointer transition-transform hover:scale-125 ${STATUS_CONFIG[well.status as keyof typeof STATUS_CONFIG].dot}`

      if (selected === well.id) {
        el.classList.add("ring-4", "ring-primary/30", "scale-125")
      }

      const marker = new mapboxgl.Marker(el)
        .setLngLat(coords)
        .addTo(mapRef.current!)

      el.addEventListener("click", () => setSelected(well.id === selected ? null : well.id))

      markersRef.current[well.id] = marker
    })

    // If a well is selected, fly to it
    if (selected && WELL_COORDINATES[selected]) {
      mapRef.current.flyTo({
        center: WELL_COORDINATES[selected],
        zoom: 9,
        essential: true
      })
    }
  }, [filtered, selected])

  return (
    <>
      <header className="flex items-center justify-between px-6 py-4 bg-background border-b border-border sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button className="lg:hidden text-muted-foreground" data-sidebar-toggle="true">
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-serif text-xl font-bold text-foreground">Well Mapping</h1>
            <p className="text-xs text-muted-foreground">{WELLS.length} wells tracked across Morocco</p>
          </div>
        </div>
        <Button size="sm" className="bg-primary text-primary-foreground gap-1.5">
          <Plus className="w-4 h-4" />
          Add Well
        </Button>
      </header>

      <main className="flex-1 px-6 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-card border border-border rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <div className="font-serif text-2xl font-bold text-foreground">{operational}</div>
              <div className="text-xs text-muted-foreground">Operational</div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center">
              <Droplets className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <div className="font-serif text-2xl font-bold text-foreground">{WELLS.length}</div>
              <div className="text-xs text-muted-foreground">Total Wells</div>
            </div>
          </div>
          <div className="bg-card border border-border rounded-2xl p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
              <Droplets className="w-5 h-5 text-primary" />
            </div>
            <div>
              <div className="font-serif text-2xl font-bold text-foreground">{(totalBeneficiaries / 1000).toFixed(1)}K</div>
              <div className="text-xs text-muted-foreground">Beneficiaries</div>
            </div>
          </div>
        </div>

        {/* Map + Table split */}
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Mapbox Well Map */}
          <div className="lg:col-span-3 bg-card border border-border rounded-2xl p-6">
            <h2 className="font-semibold text-foreground mb-4">Well Locations — Morocco</h2>
            <div className="relative bg-muted/30 rounded-xl overflow-hidden shadow-inner" style={{ height: 400 }}>
              <div ref={mapContainerRef} className="absolute inset-0 w-full h-full" />

              {/* Legend overlay */}
              <div className="absolute top-3 left-3 flex flex-col gap-1.5 bg-card/90 backdrop-blur-sm rounded-lg p-2 text-xs shadow-sm z-10 border border-border">
                {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
                  <div key={key} className="flex items-center gap-1.5">
                    <div className={`w-2.5 h-2.5 rounded-full ${cfg.dot}`} />
                    <span className="text-muted-foreground capitalize">{key}</span>
                  </div>
                ))}
              </div>

              {/* Selected well detail popup overlay */}
              {selectedWell && (
                <div className="absolute bottom-4 left-4 right-4 bg-card/95 backdrop-blur-sm border border-primary/50 rounded-xl p-4 shadow-xl z-10 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">{selectedWell.name}</h3>
                      <p className="text-xs text-muted-foreground">{selectedWell.village}, {selectedWell.region}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${STATUS_CONFIG[selectedWell.status as keyof typeof STATUS_CONFIG].cls}`}>
                      {STATUS_CONFIG[selectedWell.status as keyof typeof STATUS_CONFIG].label}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div>
                      <div className="text-muted-foreground">Depth</div>
                      <div className="font-bold text-foreground">{selectedWell.depth}m</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Drilled</div>
                      <div className="font-bold text-foreground">{selectedWell.drilledDate}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Served</div>
                      <div className="font-bold text-foreground">{selectedWell.beneficiaries.toLocaleString()}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
                  >
                    <Plus className="w-4 h-4 rotate-45" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Well Table */}
          <div className="lg:col-span-2 bg-card border border-border rounded-2xl overflow-hidden flex flex-col">
            <div className="p-4 border-b border-border">
              <div className="relative mb-3">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input placeholder="Search wells..." className="pl-8 h-9 text-sm bg-background" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
              <div className="flex gap-1.5 flex-wrap">
                {(["all", "operational", "maintenance", "planned"] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setStatusFilter(f)}
                    className={`px-2 py-1 rounded-md text-xs font-medium capitalize transition-all
                        ${statusFilter === f ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-border">
              {filtered.map((well) => {
                const cfg = STATUS_CONFIG[well.status as keyof typeof STATUS_CONFIG]
                const isSelected = selected === well.id

                return (
                  <button
                    key={well.id}
                    onClick={() => setSelected(isSelected ? null : well.id)}
                    className={`w-full text-left p-4 transition-colors hover:bg-muted/30 ${isSelected ? "bg-primary/5 border-l-2 border-primary" : ""}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-medium text-foreground text-sm truncate">{well.name}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{well.village} · {well.region}</div>
                        <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                          <span>Depth: {well.depth}m</span>
                          <span>{well.beneficiaries > 0 ? well.beneficiaries.toLocaleString() + " served" : "Upcoming"}</span>
                        </div>
                      </div>
                      <div className={`flex-shrink-0 flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold ${cfg.cls}`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
                        {cfg.label}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
