"use client"

import { useRouter, usePathname } from "next/navigation"
import { useEffect, useState } from "react"

interface NavigationHistory {
  previousPath: string | null
  goBack: () => void
}

export function useNavigationHistory(): NavigationHistory {
  const router = useRouter()
  const pathname = usePathname()
  const [previousPath, setPreviousPath] = useState<string | null>(null)

  useEffect(() => {
    const handleRouteChange = () => {
      setPreviousPath(pathname)
    }

    // Store current path as previous when navigating
    handleRouteChange()
  }, [pathname])

  const goBack = () => {
    if (previousPath && previousPath !== pathname) {
      router.push(previousPath)
    } else {
      router.back()
    }
  }

  return { previousPath, goBack }
}
