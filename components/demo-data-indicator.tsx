"use client"

import { Badge } from "@/components/ui/badge"
import { Database } from "lucide-react"

export function DemoDataIndicator() {
  if (process.env.NODE_ENV !== "development") return null

  return (
    <Badge
      variant="outline"
      className="fixed bottom-4 left-4 z-50 bg-yellow-50 text-yellow-700 border-yellow-200 shadow-sm"
    >
      <Database className="w-3 h-3 mr-1" />
      Demo Data
    </Badge>
  )
}
