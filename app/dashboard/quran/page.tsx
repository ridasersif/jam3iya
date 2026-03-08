"use client"

import { useState } from "react"
import { BookOpen, Search, Plus, GraduationCap, Star, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { STUDENTS } from "@/lib/mock-data"

const STATUS_CONFIG = {
  active: { cls: "bg-emerald-100 text-emerald-700", label: "Active" },
  graduated: { cls: "bg-primary/15 text-primary", label: "Graduated" },
  inactive: { cls: "bg-slate-100 text-slate-500", label: "Inactive" },
}

export default function QuranSchoolPage() {
  const [search, setSearch] = useState("")
  const [school, setSchool] = useState<"all" | "Marrakech" | "Ifrane">("all")

  const filtered = STUDENTS.filter((s) => {
    const m = s.name.toLowerCase().includes(search.toLowerCase())
    return m && (school === "all" || s.school === school)
  })

  const active = STUDENTS.filter((s) => s.status === "active").length
  const graduated = STUDENTS.filter((s) => s.status === "graduated").length
  const avgAttendance = Math.round(STUDENTS.reduce((s, st) => s + st.attendance, 0) / STUDENTS.length)
  const avgJuz = Math.round(STUDENTS.reduce((s, st) => s + st.juzDone, 0) / STUDENTS.length)

  return (
    <>
      <header className="flex items-center justify-between px-6 py-4 bg-background border-b border-border sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button className="lg:hidden text-muted-foreground" data-sidebar-toggle="true">
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-serif text-xl font-bold text-foreground">Quran School</h1>
            <p className="text-xs text-muted-foreground">{STUDENTS.length} students enrolled</p>
          </div>
        </div>
        <Button size="sm" className="bg-primary text-primary-foreground gap-1.5">
          <Plus className="w-4 h-4" />
          Enrol Student
        </Button>
      </header>

      <main className="flex-1 px-6 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Active Students", value: active, icon: BookOpen, color: "bg-primary/15 text-primary" },
            { label: "Graduated", value: graduated, icon: GraduationCap, color: "bg-emerald-100 text-emerald-600" },
            { label: "Avg Attendance", value: avgAttendance + "%", icon: Star, color: "bg-amber-100 text-amber-600" },
            { label: "Avg Juz Done", value: avgJuz + "/30", icon: BookOpen, color: "bg-secondary/15 text-secondary" },
          ].map((s) => {
            const Icon = s.icon
            return (
              <div key={s.label} className="bg-card border border-border rounded-2xl p-4">
                <div className={`inline-flex w-9 h-9 rounded-xl items-center justify-center mb-2 ${s.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="font-serif text-2xl font-bold text-foreground">{s.value}</div>
                <div className="text-xs text-muted-foreground">{s.label}</div>
              </div>
            )
          })}
        </div>

        {/* School progress overview */}
        <div className="grid sm:grid-cols-2 gap-4">
          {["Marrakech", "Ifrane"].map((schoolName) => {
            const schoolStudents = STUDENTS.filter((s) => s.school === schoolName)
            const avgJuzSchool = Math.round(schoolStudents.reduce((s, st) => s + st.juzDone, 0) / schoolStudents.length)
            return (
              <div key={schoolName} className="bg-card border border-border rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-foreground">{schoolName} School</h3>
                  <span className="text-xs text-muted-foreground">{schoolStudents.length} students</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Average Memorisation Progress</span>
                    <span className="font-semibold text-primary">{avgJuzSchool}/30 Juz</span>
                  </div>
                  <Progress value={(avgJuzSchool / 30) * 100} className="h-2 bg-muted" />
                </div>
              </div>
            )
          })}
        </div>

        {/* Search + School filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search students..." className="pl-9 bg-card" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-2">
            {(["all", "Marrakech", "Ifrane"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setSchool(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all
                    ${school === f ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground hover:text-foreground"}`}
              >
                {f === "all" ? "All Schools" : f}
              </button>
            ))}
          </div>
        </div>

        {/* Students grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((student) => {
            const pct = Math.round((student.juzDone / 30) * 100)
            const sc = STATUS_CONFIG[student.status as keyof typeof STATUS_CONFIG]
            return (
              <div key={student.id} className="bg-card border border-border rounded-2xl p-4 hover:shadow-md transition-shadow group">
                {/* Avatar + name */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center font-bold text-primary text-sm flex-shrink-0">
                    {student.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-foreground text-sm truncate">{student.name}</div>
                    <div className="text-xs text-muted-foreground">Age {student.age} · {student.school}</div>
                  </div>
                </div>

                {/* Juz progress */}
                <div className="space-y-1.5 mb-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Quran Memorisation</span>
                    <span className="font-bold text-primary">{student.juzDone}/30 Juz</span>
                  </div>
                  <Progress value={pct} className="h-1.5 bg-muted" />
                </div>

                {/* Attendance + status */}
                <div className="flex items-center justify-between">
                  <div className="text-xs text-muted-foreground">
                    Attendance: <span className={`font-semibold ${student.attendance >= 95 ? "text-emerald-600" : student.attendance >= 85 ? "text-amber-600" : "text-red-500"}`}>{student.attendance}%</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${sc.cls}`}>{sc.label}</span>
                </div>

                {/* Enrolled date */}
                <div className="mt-2 pt-2 border-t border-border text-xs text-muted-foreground">
                  Enrolled: {student.enrolled}
                </div>
              </div>
            )
          })}
        </div>
      </main>
    </>
  )
}
