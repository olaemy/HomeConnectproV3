"use client"

import type React from "react"

import { useRole, type UserRole } from "@/hooks/use-role"
import { Button } from "@/components/ui/button"
import { AlertCircle, Users, Building, Shield } from "lucide-react"

interface WithRoleHintProps {
  requiredRoles: UserRole[]
  children: React.ReactNode
}

const roleIcons = {
  tenant: Users,
  manager: Building,
  owner: Building,
  agent: Shield,
}

const roleLabels = {
  tenant: "Tenant",
  manager: "Manager",
  owner: "Owner",
  agent: "Agent",
}

export function WithRoleHint({ requiredRoles, children }: WithRoleHintProps) {
  const { role: currentRole, setRole } = useRole()

  // Only show in development
  const isDev = process.env.NODE_ENV === "development"

  // Don't show banner if no role is set or if current role is in required roles
  const shouldShowBanner = isDev && currentRole && !requiredRoles.includes(currentRole)

  const handleSwitchRole = () => {
    if (requiredRoles.length > 0) {
      setRole(requiredRoles[0])
    }
  }

  const requiredRoleLabels = requiredRoles.map((role) => roleLabels[role]).join(" / ")
  const currentRoleLabel = currentRole ? roleLabels[currentRole] : "Unknown"
  const CurrentRoleIcon = currentRole ? roleIcons[currentRole] : AlertCircle

  return (
    <>
      {shouldShowBanner && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-3">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-4 w-4 text-amber-600 flex-shrink-0" />
              <p className="text-sm text-amber-800">
                This page is intended for <span className="font-medium">{requiredRoleLabels}</span>. You're previewing
                as{" "}
                <span className="inline-flex items-center gap-1 font-medium">
                  <CurrentRoleIcon className="h-3 w-3" />
                  {currentRoleLabel}
                </span>
                .
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSwitchRole}
              className="text-amber-700 border-amber-300 hover:bg-amber-100 flex-shrink-0 bg-transparent"
            >
              Switch to {roleLabels[requiredRoles[0]]}
            </Button>
          </div>
        </div>
      )}
      {children}
    </>
  )
}

export function withRoleHint(requiredRoles: UserRole[]) {
  return <P extends object>(Component: React.ComponentType<P>) =>
    function WrappedComponent(props: P) {
      return (
        <WithRoleHint requiredRoles={requiredRoles}>
          <Component {...props} />
        </WithRoleHint>
      )
    }
}
