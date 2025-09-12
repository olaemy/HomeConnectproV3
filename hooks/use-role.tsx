"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"

export type UserRole = "tenant" | "manager" | "owner" | "agent" | null

export function useRole() {
  const [role, setRoleState] = useState<UserRole>(null)
  const searchParams = useSearchParams()
  const router = useRouter()

  useEffect(() => {
    // Check for query parameter first
    const queryRole = searchParams.get("role") as UserRole
    if (queryRole && ["tenant", "manager", "owner", "agent"].includes(queryRole)) {
      setRoleState(queryRole)
      localStorage.setItem("myhouse.role", queryRole)
      return
    }

    // Load from localStorage
    const savedRole = localStorage.getItem("myhouse.role") as UserRole
    if (savedRole && ["tenant", "manager", "owner", "agent"].includes(savedRole)) {
      setRoleState(savedRole)
    }
  }, [searchParams])

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole)
    if (newRole) {
      localStorage.setItem("myhouse.role", newRole)
      localStorage.setItem("myhouse.role.timestamp", new Date().toISOString())
    } else {
      localStorage.removeItem("myhouse.role")
      localStorage.removeItem("myhouse.role.timestamp")
    }
  }

  const getRoleDashboard = (userRole: UserRole): string => {
    switch (userRole) {
      case "tenant":
        return "/my-homes"
      case "manager":
      case "owner":
        return "/my-properties"
      case "agent":
        return "/agent"
      default:
        return "/discover"
    }
  }

  return { role, setRole, getRoleDashboard }
}
