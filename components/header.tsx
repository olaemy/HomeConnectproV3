"use client"

import { Megaphone, Clock } from "lucide-react"
import { CityLogo } from "@/components/ui/city-logo"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { HeaderSafeModeToggle } from "@/components/safety/header-safe-mode-toggle"
import { NotificationDropdown } from "@/components/notification-dropdown"
import { UserDropdownMenu } from "@/components/user-dropdown-menu"
import { useMediaQuery } from "@/hooks/use-media-query"
import Link from "next/link"

export function Header() {
  const { user, isLoading } = useAuth()
  const isDesktop = useMediaQuery("(min-width: 1024px)")

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b z-50 flex items-center px-4">
      <div className="flex items-center">
        <Link href="/discover" className="flex items-center group">
          <CityLogo className="text-purple-600 mr-2 transition-all duration-200 group-hover:scale-110" size={32} />
          <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            HouseApp
          </span>
        </Link>
      </div>

      <div className="flex items-center ml-auto">
        {isLoading ? (
          <div className="w-24 h-6 bg-gray-200 dark:bg-gray-700 rounded-md animate-pulse" />
        ) : user ? (
          <>
            <HeaderSafeModeToggle />
            <Link href="/announcements">
              <Button variant="ghost" size="sm" className="relative icon-button-stable">
                <Megaphone size={20} />
              </Button>
            </Link>
            <Link href="/my-reminders">
              <Button variant="ghost" size="sm" className="relative icon-button-stable">
                <Clock size={20} />
              </Button>
            </Link>
            <NotificationDropdown hasNotifications={true} />
            <UserDropdownMenu />
          </>
        ) : (
          <div className="flex items-center gap-2">
            <Button variant="ghost">Sign In</Button>
            <Button>Get Started</Button>
          </div>
        )}
      </div>
    </header>
  )
}
