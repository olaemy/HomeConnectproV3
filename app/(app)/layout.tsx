"use client"

import type React from "react"

import { usePathname, useRouter } from "next/navigation"
import { BottomNavigation } from "@/components/bottom-navigation"
import { DesktopSidebar } from "@/components/desktop-sidebar"
import { Header } from "@/components/header"
import { DevRoleSwitcher } from "@/components/dev-role-switcher"
import { RolePreviewBanner } from "@/components/role-preview-banner"
import { LayoutDebugPanel } from "@/components/layout-debug-panel"
import { useMediaQuery } from "@/hooks/use-media-query"
import { useAuth } from "@/hooks/use-auth"
import { useRole } from "@/hooks/use-role"
import { useDeepLinks } from "@/hooks/use-deep-links"
import { useEffect } from "react"

// Map URL paths to navigation tab IDs
const pathToTab: { [key: string]: string } = {
  "/discover": "discover",
  "/add": "add",
  "/recommendations": "recommendations",
  "/chats": "messages",
  "/profile": "profile",
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const isDesktop = useMediaQuery("(min-width: 1024px)")
  const { user, isLoading, isAccountRestricted } = useAuth()
  const { role, getRoleDashboard } = useRole()

  useDeepLinks()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/") // Redirect to landing page if not logged in
    }
  }, [user, isLoading, router])

  useEffect(() => {
    if (!isLoading && user && isAccountRestricted && pathname !== "/account-restricted") {
      router.push("/account-restricted")
    }
  }, [user, isLoading, isAccountRestricted, pathname, router])

  useEffect(() => {
    if (!isLoading && user && role && pathname === "/discover") {
      // Check if user has been to their role dashboard before (to avoid infinite redirects)
      const hasVisitedDashboard = localStorage.getItem(`myhouse.visited.${role}`)
      if (!hasVisitedDashboard) {
        // First time with this role, stay on discover
        localStorage.setItem(`myhouse.visited.${role}`, "true")
      }
    }
  }, [user, isLoading, role, pathname, getRoleDashboard])

  // Determine active tab from the current URL path
  const activeTab = Object.entries(pathToTab).find(([path]) => pathname.startsWith(path))?.[1] || "discover"

  if (isLoading || !user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p>Loading...</p>
      </div>
    )
  }

  if (isAccountRestricted && pathname === "/account-restricted") {
    return <>{children}</>
  }

  if (isDesktop) {
    return (
      <div className="bg-gray-50 dark:bg-gray-900/50">
        <Header />
        <DesktopSidebar activeTab={activeTab} />

        <main className="app-main">
          <div className="container mx-auto px-3 md:px-6 lg:px-8 pb-8">{children}</div>
        </main>

        <DevRoleSwitcher />
        <RolePreviewBanner />
        <LayoutDebugPanel />
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white dark:bg-gray-900 border-x border-gray-200 dark:border-gray-800 shadow-2xl">
      <Header />
      <main className="app-main mobile-safe-pb">
        <div className="px-4">{children}</div>
      </main>
      <div className="fixed bottom-0 inset-x-0 z-50 max-w-md mx-auto">
        <BottomNavigation activeTab={activeTab} />
      </div>
      <DevRoleSwitcher />
      <RolePreviewBanner />
      <LayoutDebugPanel />
    </div>
  )
}
