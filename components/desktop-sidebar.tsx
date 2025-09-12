"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Heart, Plus, MessageCircle, User, Settings, Building2, Search, Home, LogOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CityLogo } from "@/components/ui/city-logo"
import { useRole } from "@/hooks/use-role"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useAuth } from "@/hooks/use-auth"

interface DesktopSidebarProps {
  activeTab: string
}

export function DesktopSidebar({ activeTab }: DesktopSidebarProps) {
  const pathname = usePathname()
  const { role } = useRole()
  const { logout } = useAuth()

  const getNavigationForRole = () => {
    const baseNavigation = [
      { id: "discover", href: "/discover", label: "Discover", icon: Search },
      { id: "add", href: "/add", label: "Add Listing", icon: Plus },
      { id: "recs", href: "/recommendations", label: "Recommendations", icon: Heart },
      { id: "chats", href: "/chats", label: "Messages", icon: MessageCircle },
    ]

    // Add role-specific navigation
    if (role === "manager" || role === "owner") {
      baseNavigation.splice(2, 0, {
        id: "properties",
        href: "/my-properties",
        label: "My Properties",
        icon: Building2,
      })
    } else if (role === "tenant") {
      baseNavigation.splice(2, 0, {
        id: "my-homes",
        href: "/my-homes",
        label: "My Homes",
        icon: Home,
      })
    }

    baseNavigation.push({ id: "profile", href: "/profile", label: "Profile", icon: User })

    return baseNavigation
  }

  const navigation = getNavigationForRole()

  const isActiveRoute = (href: string) => {
    return pathname === href || pathname.startsWith(href + "/")
  }

  return (
    <div className="w-64 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border-r border-white/20 dark:border-gray-800/20 h-full flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-white/20 dark:border-gray-800/20">
        <Link href="/discover" className="flex items-center group">
          <CityLogo className="text-purple-600 mr-2 transition-all duration-200 group-hover:scale-110" size={32} />
          <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            HouseApp
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {navigation.map((item) => {
            const isActive = isActiveRoute(item.href)

            return (
              <Link key={item.id} href={item.href}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className={`w-full justify-start transition-all duration-200 group ${
                    isActive
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40 hover:scale-105 active:scale-95"
                      : "hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 hover:text-purple-600 dark:hover:text-purple-400 hover:scale-105 active:scale-95"
                  }`}
                  data-active={isActive}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.icon && (
                    <item.icon
                      className={`mr-3 h-4 w-4 transition-all duration-200 ${
                        isActive
                          ? "text-white"
                          : "text-gray-600 dark:text-gray-400 group-hover:text-purple-500 group-hover:scale-110"
                      }`}
                    />
                  )}
                  {item.label}
                  {isActive && <div className="absolute inset-0 bg-white/10 rounded-md pointer-events-none" />}
                </Button>
              </Link>
            )
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-white/20 dark:border-gray-800/20 space-y-2">
        {/* Settings Button */}
        <Link href="/settings">
          <Button
            variant="ghost"
            className="w-full justify-start hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 hover:text-purple-600 dark:hover:text-purple-400 transition-all duration-200 hover:scale-105 active:scale-95 group"
          >
            <Settings className="mr-3 h-4 w-4 text-gray-600 dark:text-gray-400 group-hover:text-purple-500 group-hover:scale-110 transition-all duration-200" />
            Settings
          </Button>
        </Link>

        {/* Logout Button with Confirmation */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              className="w-full justify-start hover:bg-red-50 dark:hover:bg-red-950/20 hover:text-red-600 dark:hover:text-red-400 transition-all duration-200 hover:scale-105 active:scale-95 group"
            >
              <LogOut className="mr-3 h-4 w-4 text-gray-600 dark:text-gray-400 group-hover:text-red-500 group-hover:scale-110 transition-all duration-200" />
              Logout
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure you want to log out?</AlertDialogTitle>
              <AlertDialogDescription>
                You will be signed out of your account and redirected to the login page.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={logout} className="bg-red-600 hover:bg-red-700 focus:ring-red-600">
                Log out
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  )
}
