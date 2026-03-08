"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex h-screen bg-muted/30 overflow-hidden">
      <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Children receive onMenuClick via context or prop drilling */}
        <div
          className="flex-1 overflow-auto"
          id="dashboard-content"
          data-menu-toggle="true"
          onClick={(e) => {
            // Allow header's menu button to toggle sidebar
            const target = e.target as HTMLElement
            if (target.closest("[data-sidebar-toggle]")) {
              setSidebarOpen(true)
            }
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
