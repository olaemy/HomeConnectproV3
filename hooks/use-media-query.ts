"use client"

import { useState, useEffect } from "react"

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(query)

    setMatches(media.matches)

    const listener = (e: MediaQueryListEvent) => setMatches(e.matches)

    if (media.addListener) {
      media.addListener(listener)
    } else {
      media.addEventListener("change", listener)
    }

    return () => {
      if (media.removeListener) {
        media.removeListener(listener)
      } else {
        media.removeEventListener("change", listener)
      }
    }
  }, [query])

  return matches
}
