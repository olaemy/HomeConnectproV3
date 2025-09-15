"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import {
  Heart,
  MessageCircle,
  Search,
  HeartIcon,
  MessageCircleIcon,
  SearchIcon,
  Plus,
  Building2,
  Home,
} from "lucide-react"
import { RoleSelectionModal } from "./role-selection-modal"
import { useRole } from "@/hooks/use-role"

type NavTab = "discover" | "recommendations" | "messages" | "my-properties" | "my-homes" | "add"

interface BottomNavigationProps {
  activeTab: NavTab
}

export function BottomNavigation({ activeTab }: BottomNavigationProps) {
  const [pressedTab, setPressedTab] = useState<NavTab | null>(null)
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false)
  const pathname = usePathname()
  const { role } = useRole()

  const getTabsForRole = () => {
    const baseTabs = [
      {
        id: "discover",
        href: "/discover",
        label: "Discover",
        icon: Search,
        activeIcon: SearchIcon,
        badge: null,
      },
      {
        id: "recommendations",
        href: "/recommendations",
        label: "Recs",
        icon: Heart,
        activeIcon: HeartIcon,
        badge: 3,
      },
      {
        id: "add",
        href: "#",
        label: "Add",
        icon: Plus,
        activeIcon: Plus,
        badge: null,
        isSpecial: true,
      },
      {
        id: "messages",
        href: "/chats",
        label: "Messages",
        icon: MessageCircle,
        activeIcon: MessageCircleIcon,
        badge: 2,
      },
    ]

    // Add role-specific tab
    if (role === "manager" || role === "owner") {
      baseTabs.push({
        id: "my-properties",
        href: "/my-properties",
        label: "Properties",
        icon: Building2,
        activeIcon: Building2,
        badge: null,
      })
    } else if (role === "tenant") {
      baseTabs.push({
        id: "my-homes",
        href: "/my-homes",
        label: "My Homes",
        icon: Home,
        activeIcon: Home,
        badge: null,
      })
    }

    return baseTabs
  }

  const tabs = getTabsForRole()

  const isActiveRoute = (href: string) => {
    if (href === "#") return false
    return pathname === href || pathname.startsWith(href + "/")
  }

  const handleTabClick = (tab: any, e: React.MouseEvent) => {
    if (tab.id === "add") {
      e.preventDefault()
      setIsRoleModalOpen(true)
    }
  }

  return (
    <>
      <nav className="fixed bottom-0 inset-x-0 z-50 bg-background/80 backdrop-blur border-t supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center justify-around px-2 py-3 mobile-safe-pb">
          {tabs.map((tab) => {
            const isActive = isActiveRoute(tab.href)
            const IconComponent = isActive ? tab.activeIcon : tab.icon
            const isPressed = pressedTab === tab.id

            return (
              <div key={tab.id} className="relative">
                <Link
                  href={tab.href}
                  onClick={(e) => handleTabClick(tab, e)}
                  className={`relative flex flex-col items-center justify-center p-3 min-w-[44px] min-h-[44px] rounded-2xl transition-all duration-200 group ${
                    tab.isSpecial
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/40 hover:scale-105 active:scale-95"
                      : isActive
                        ? "text-purple-600 bg-purple-50 dark:bg-purple-900/20 dark:text-purple-400"
                        : "text-gray-500 hover:text-purple-600 hover:bg-purple-50/50 dark:hover:bg-purple-900/10 dark:hover:text-purple-400 hover:scale-105 active:scale-95"
                  }`}
                  onTouchStart={() => setPressedTab(tab.id as NavTab)}
                  onTouchEnd={() => setPressedTab(null)}
                  onMouseDown={() => setPressedTab(tab.id as NavTab)}
                  onMouseUp={() => setPressedTab(null)}
                  onMouseLeave={() => setPressedTab(null)}
                  data-active={isActive}
                  aria-current={isActive ? "page" : undefined}
                >
                  <motion.div
                    whileHover={{ scale: tab.isSpecial ? 1.05 : 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    animate={isActive && !tab.isSpecial ? { scale: [1, 1.2, 1] } : {}}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                      duration: isActive ? 0.3 : 0.2,
                    }}
                  >
                    <div className="relative transition-all duration-200">
                      <IconComponent
                        size={24}
                        className={`transition-all duration-200 ${isPressed ? "scale-90" : ""}`}
                      />
                      {isActive && !tab.isSpecial && (
                        <motion.div
                          className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                    </div>
                    <span
                      className={`text-xs font-medium mt-1 transition-all duration-200 ${
                        tab.isSpecial ? "text-white" : ""
                      }`}
                    >
                      {tab.label}
                    </span>
                    {tab.badge && (
                      <motion.div
                        className="absolute -top-1 -right-1 gradient-primary text-white text-xs rounded-full min-w-[18px] h-[18px] flex items-center justify-center shadow-lg glow-purple"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                          delay: 0.1,
                        }}
                      >
                        {tab.badge}
                      </motion.div>
                    )}
                    <div className="absolute bottom-full mb-2 px-2 py-1 bg-gray-900/90 dark:bg-gray-100/90 text-white dark:text-gray-900 text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap backdrop-blur-sm scale-95 group-hover:scale-100">
                      {tab.label}
                    </div>
                  </motion.div>
                </Link>
              </div>
            )
          })}
        </div>
      </nav>

      <RoleSelectionModal isOpen={isRoleModalOpen} onClose={() => setIsRoleModalOpen(false)} />
    </>
  )
}
