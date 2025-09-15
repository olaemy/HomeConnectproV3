"use client"
import { RecsTab } from "@/components/tabs/recs-tab"

export default function RecommendationsPage() {
  return (
    <div className="h-screen pb-20 md:pb-0 mobile-safe-pb">
      <RecsTab />
      {/* Additional content can be added here if needed */}
    </div>
  )
}
