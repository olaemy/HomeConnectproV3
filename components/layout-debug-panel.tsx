"use client"

import { useEffect, useState } from "react"

interface ScrollInfo {
  mainScrollTop: number
  windowScrollTop: number
  isMainScrolling: boolean
  isWindowScrolling: boolean
}

export function LayoutDebugPanel() {
  const [scrollInfo, setScrollInfo] = useState<ScrollInfo>({
    mainScrollTop: 0,
    windowScrollTop: 0,
    isMainScrolling: false,
    isWindowScrolling: false,
  })
  const [cssVars, setCssVars] = useState<Record<string, string>>({})

  useEffect(() => {
    // Only show in development
    if (process.env.NODE_ENV !== "development") return

    // Get CSS custom properties
    const updateCssVars = () => {
      const root = document.documentElement
      const computedStyle = getComputedStyle(root)
      setCssVars({
        headerHeight: computedStyle.getPropertyValue("--app-header-h"),
        sidebarWidth: computedStyle.getPropertyValue("--app-sidebar-w"),
      })
    }

    updateCssVars()

    // Track scroll events
    let mainScrollTimeout: NodeJS.Timeout
    let windowScrollTimeout: NodeJS.Timeout

    const handleMainScroll = () => {
      const main = document.querySelector("main")
      if (main) {
        setScrollInfo((prev) => ({
          ...prev,
          mainScrollTop: main.scrollTop,
          isMainScrolling: true,
        }))

        clearTimeout(mainScrollTimeout)
        mainScrollTimeout = setTimeout(() => {
          setScrollInfo((prev) => ({ ...prev, isMainScrolling: false }))
        }, 150)
      }
    }

    const handleWindowScroll = () => {
      setScrollInfo((prev) => ({
        ...prev,
        windowScrollTop: window.scrollY,
        isWindowScrolling: true,
      }))

      clearTimeout(windowScrollTimeout)
      windowScrollTimeout = setTimeout(() => {
        setScrollInfo((prev) => ({ ...prev, isWindowScrolling: false }))
      }, 150)
    }

    // Add scroll listeners
    const main = document.querySelector("main")
    main?.addEventListener("scroll", handleMainScroll)
    window.addEventListener("scroll", handleWindowScroll)

    // Add visual indicators
    const addDebugStyles = () => {
      const style = document.createElement("style")
      style.id = "layout-debug-styles"
      style.textContent = `
        .app-shell main {
          outline: 2px dashed #10b981 !important;
          outline-offset: -2px;
        }
        .app-shell header {
          outline: 2px dashed #3b82f6 !important;
          outline-offset: -2px;
        }
        .app-shell aside {
          outline: 2px dashed #8b5cf6 !important;
          outline-offset: -2px;
        }
      `
      document.head.appendChild(style)
    }

    addDebugStyles()

    return () => {
      main?.removeEventListener("scroll", handleMainScroll)
      window.removeEventListener("scroll", handleWindowScroll)
      clearTimeout(mainScrollTimeout)
      clearTimeout(windowScrollTimeout)

      // Remove debug styles
      const debugStyles = document.getElementById("layout-debug-styles")
      debugStyles?.remove()
    }
  }, [])

  // Only render in development
  if (process.env.NODE_ENV !== "development") return null

  return (
    <div className="fixed top-4 right-4 z-[9999] bg-black/90 text-white p-4 rounded-lg text-xs font-mono max-w-xs">
      <div className="font-bold mb-2 text-green-400">Layout Debug Panel</div>

      <div className="space-y-2">
        <div>
          <div className="text-blue-400">CSS Variables:</div>
          <div>Header: {cssVars.headerHeight || "not set"}</div>
          <div>Sidebar: {cssVars.sidebarWidth || "not set"}</div>
        </div>

        <div>
          <div className="text-purple-400">Scroll Status:</div>
          <div className={scrollInfo.isMainScrolling ? "text-green-400" : ""}>
            Main: {scrollInfo.mainScrollTop}px {scrollInfo.isMainScrolling ? "📜" : ""}
          </div>
          <div className={scrollInfo.isWindowScrolling ? "text-red-400" : ""}>
            Window: {scrollInfo.windowScrollTop}px {scrollInfo.isWindowScrolling ? "⚠️" : ""}
          </div>
        </div>

        <div>
          <div className="text-yellow-400">Expected Behavior:</div>
          <div className="text-xs text-gray-300">
            • Main should scroll (green outline) • Window should NOT scroll • Header/sidebar stay fixed (blue/purple
            outlines)
          </div>
        </div>
      </div>
    </div>
  )
}
