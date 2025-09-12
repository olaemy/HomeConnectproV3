"use client"

import { useState } from "react"
import { useRole } from "@/hooks/use-role"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useMediaQuery } from "@/hooks/use-media-query"

export function RolePreviewBanner() {
  const { role } = useRole()
  const [dismissed, setDismissed] = useState(false)
  const isMobile = useMediaQuery("(max-width: 768px)")

  // Only show in development and when role is set
  if (process.env.NODE_ENV !== "development" || !role || dismissed) {
    return null
  }

  const roleLabels = {
    tenant: "Tenant",
    manager: "Manager",
    owner: "Owner",
    agent: "Agent",
  }

  if (isMobile) {
    return (
      <div className="fixed bottom-20 left-4 right-4 z-40 bg-purple-600 text-white px-3 py-2 rounded-lg shadow-lg flex items-center justify-between">
        <span className="text-sm font-medium">Previewing as: {roleLabels[role]}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setDismissed(true)}
          className="h-6 w-6 p-0 text-white hover:bg-white/20"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    )
  }

  return (
    <div className="fixed top-16 right-4 z-40 bg-purple-600 text-white px-3 py-2 rounded-lg shadow-lg flex items-center gap-2">
      <span className="text-sm font-medium">Previewing as: {roleLabels[role]}</span>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setDismissed(true)}
        className="h-6 w-6 p-0 text-white hover:bg-white/20"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  )
}
