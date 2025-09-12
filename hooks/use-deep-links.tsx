"use client"

import { useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { toast } from "sonner"
import { demoStore } from "@/lib/demo-store"
import { useRole } from "./use-role"

export function useDeepLinks() {
  const searchParams = useSearchParams()
  const { setRole } = useRole()

  useEffect(() => {
    const acceptInvite = searchParams.get("acceptInvite")
    const propertyId = searchParams.get("propertyId")

    if (acceptInvite === "tenant" && propertyId) {
      const success = demoStore.acceptTenantInvite(propertyId)
      if (success) {
        setRole("tenant")
        toast.success("Welcome to your new home!", {
          description: "You have successfully joined as a tenant.",
        })
      } else {
        toast.error("Invalid invite link", {
          description: "The property could not be found.",
        })
      }

      // Clean up URL
      const url = new URL(window.location.href)
      url.searchParams.delete("acceptInvite")
      url.searchParams.delete("propertyId")
      window.history.replaceState({}, "", url.toString())
    }

    const acceptManagerInvite = searchParams.get("acceptManagerInvite")

    if (acceptManagerInvite) {
      const success = demoStore.acceptManagerInvite(acceptManagerInvite)
      if (success) {
        setRole("manager")
        toast.success("Manager role assigned!", {
          description: "You are now managing this property.",
        })
      } else {
        toast.error("Invalid manager invite", {
          description: "The property could not be found.",
        })
      }

      // Clean up URL
      const url = new URL(window.location.href)
      url.searchParams.delete("acceptManagerInvite")
      window.history.replaceState({}, "", url.toString())
    }
  }, [searchParams, setRole])
}
