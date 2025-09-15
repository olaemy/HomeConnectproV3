"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Heart, Plus, MessageCircle, User, Settings, Building2, Search, Home, LogOut } from "lucide-react"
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
    <aside className="fixed left-0 top-16 w-64 h-[calc(100vh-4rem)] overflow-y-auto border-r bg-white flex flex-col">
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {navigation.map((item) => {
            const isActive = isActiveRoute(item.href)

            return (
              <li key={item.id} className="group">
                <Link href={item.href}>
                  <a
                    className={`
                    flex items-center gap-3 px-3 py-2 rounded-lg
                    border border-transparent
                    hover:border-muted
                    hover:bg-muted/30
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30
                    transition-colors
                    ${
                      isActive
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25 border-purple-500/20"
                        : "text-gray-700 dark:text-gray-300"
                    }
                  `}
                  >
                    {item.icon && (
                      <item.icon
                        className={`h-4 w-4 transition-colors ${
                          isActive ? "text-white" : "text-gray-600 dark:text-gray-400 group-hover:text-purple-500"
                        }`}
                      />
                    )}
                    {item.label}
                  </a>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-white/20 dark:border-gray-800/20 space-y-2 flex-shrink-0">
        {/* Settings Button */}
        <ul className="space-y-2">
          <li className="group">
            <Link href="/settings">
              <a
                className="
                flex items-center gap-3 px-3 py-2 rounded-lg
                border border-transparent
                hover:border-muted
                hover:bg-muted/30
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30
                transition-colors
                text-gray-700 dark:text-gray-300
              "
              >
                <Settings className="h-4 w-4 text-gray-600 dark:text-gray-400 group-hover:text-purple-500 transition-colors" />
                Settings
              </a>
            </Link>
          </li>

          {/* Logout Button with Confirmation */}
          <li className="group">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <button
                  className="
                  w-full flex items-center gap-3 px-3 py-2 rounded-lg
                  border border-transparent
                  hover:border-red-200 dark:hover:border-red-800
                  hover:bg-red-50 dark:hover:bg-red-950/20
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/30
                  transition-colors
                  text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400
                "
                >
                  <LogOut className="h-4 w-4 text-gray-600 dark:text-gray-400 group-hover:text-red-500 transition-colors" />
                  Logout
                </button>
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
          </li>
        </ul>
      </div>
    </aside>
  )
}
