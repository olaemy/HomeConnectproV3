"use client"

import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useNavigationHistory } from "@/hooks/use-navigation-history"

interface BackButtonProps {
  fallbackPath?: string
  className?: string
  size?: "sm" | "md" | "lg"
}

export function BackButton({ fallbackPath = "/discover", className, size = "sm" }: BackButtonProps) {
  const { goBack } = useNavigationHistory()

  const handleBack = () => {
    try {
      goBack()
    } catch {
      // Fallback to specified path if history navigation fails
      window.location.href = fallbackPath
    }
  }

  return (
    <Button variant="ghost" size={size} onClick={handleBack} className={className}>
      <ArrowLeft size={20} className="mr-2" />
      Back
    </Button>
  )
}
