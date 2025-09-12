"use client"

import { useRole, type UserRole } from "@/hooks/use-role"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function DevRoleSwitcher() {
  const { role, setRole } = useRole()

  // Only show in development
  if (process.env.NODE_ENV !== "development") {
    return null
  }

  const roles: { value: UserRole; label: string }[] = [
    { value: "tenant", label: "Tenant" },
    { value: "manager", label: "Manager" },
    { value: "owner", label: "Owner" },
    { value: "agent", label: "Agent" },
  ]

  return (
    <Card className="fixed top-4 right-4 z-50 p-2 bg-white/95 backdrop-blur-sm border shadow-lg">
      <div className="flex items-center gap-1">
        <span className="text-xs font-medium text-gray-600 mr-2">Dev:</span>
        {roles.map(({ value, label }) => (
          <Button
            key={value}
            variant={role === value ? "default" : "ghost"}
            size="sm"
            onClick={() => setRole(value)}
            className="h-7 px-2 text-xs"
          >
            {label}
          </Button>
        ))}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setRole(null)}
          className="h-7 px-2 text-xs text-red-600 hover:text-red-700"
        >
          Clear
        </Button>
      </div>
    </Card>
  )
}
