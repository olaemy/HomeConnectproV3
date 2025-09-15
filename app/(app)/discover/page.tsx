"use client"

import { useState } from "react"
import { RoommatesTab } from "@/components/tabs/roommates-tab"
import { ApartmentsTab } from "@/components/tabs/apartments-tab"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  SlidersHorizontal,
  Grid3X3,
  List,
  MapPin,
  Calendar,
  BedDouble,
  DollarSign,
  Filter,
  Building,
  Users,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export default function DiscoverPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [activeTab, setActiveTab] = useState("properties")
  const [filters, setFilters] = useState({
    priceRange: "",
    bedrooms: "",
    amenities: [] as string[],
    location: "",
    availableDate: "",
  })

  const clearFilters = () => {
    setFilters({
      priceRange: "",
      bedrooms: "",
      amenities: [],
      location: "",
      availableDate: "",
    })
  }

  const hasActiveFilters = Object.values(filters).some((value) =>
    Array.isArray(value) ? value.length > 0 : value !== "",
  )

  return (
    <div className="h-full flex flex-col">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full h-full flex flex-col">
        <section className="sticky top-[calc(var(--app-header-h))] z-40 bg-background/80 backdrop-blur border-b">
          <div className="p-4 space-y-4">
            {/* Search and View Controls */}
            <div className="flex items-center space-x-3">
              <div className="relative flex-1">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search properties, locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-50 dark:bg-gray-800 border-0 h-11"
                />
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className={`hover-stable h-11 px-4 ${showFilters ? "bg-purple-50 border-purple-200 text-purple-700" : ""}`}
              >
                <SlidersHorizontal size={16} className="mr-2" />
                Filters
                {hasActiveFilters && (
                  <Badge className="ml-2 bg-purple-500 text-white text-xs px-1.5 py-0.5">
                    {Object.values(filters).filter((v) => (Array.isArray(v) ? v.length > 0 : v !== "")).length}
                  </Badge>
                )}
              </Button>
              <div className="hidden md:flex items-center space-x-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="icon-button-stable"
                >
                  <Grid3X3 size={16} />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="icon-button-stable"
                >
                  <List size={16} />
                </Button>
              </div>
            </div>

            {/* Enhanced Filters Panel */}
            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4 pt-2 border-t border-gray-200/20"
                >
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Price Range</label>
                      <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                        <DollarSign size={14} className="mr-2" />
                        {filters.priceRange || "Any Price"}
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Bedrooms</label>
                      <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                        <BedDouble size={14} className="mr-2" />
                        {filters.bedrooms || "Any"}
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Location</label>
                      <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                        <MapPin size={14} className="mr-2" />
                        {filters.location || "All Areas"}
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Available Date</label>
                      <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                        <Calendar size={14} className="mr-2" />
                        {filters.availableDate || "Any Date"}
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline" size="sm" className="bg-transparent">
                        <Filter size={14} className="mr-1" />
                        Amenities
                      </Button>
                      <Button variant="outline" size="sm" className="bg-transparent">
                        Pet Friendly
                      </Button>
                      <Button variant="outline" size="sm" className="bg-transparent">
                        Parking
                      </Button>
                    </div>
                    {hasActiveFilters && (
                      <Button variant="ghost" size="sm" onClick={clearFilters} className="text-purple-600">
                        Clear All
                      </Button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="px-4 pb-4">
            <TabsList className="grid w-full grid-cols-2 bg-white/70 dark:bg-slate-900/40 border border-gray-200/60">
              <TabsTrigger
                value="properties"
                className={`text-sm font-medium flex items-center gap-2 ${
                  activeTab === "properties"
                    ? "px-4 py-2 rounded-full bg-[var(--brand-gradient)] text-white shadow-[0_4px_18px_-6px_var(--brand-glow)]"
                    : "bg-white/70 dark:bg-slate-900/40 border border-gray-200/60 hover:bg-white/90"
                }`}
              >
                <Building size={16} />
                Properties
              </TabsTrigger>
              <TabsTrigger
                value="roommates"
                className={`text-sm font-medium flex items-center gap-2 ${
                  activeTab === "roommates"
                    ? "px-4 py-2 rounded-full bg-[var(--brand-gradient)] text-white shadow-[0_4px_18px_-6px_var(--brand-glow)]"
                    : "bg-white/70 dark:bg-slate-900/40 border border-gray-200/60 hover:bg-white/90"
                }`}
              >
                <Users size={16} />
                Roommates
              </TabsTrigger>
            </TabsList>
          </div>
        </section>

        <div className="flex-1 overflow-hidden">
          <TabsContent value="properties" className="h-full m-0">
            <div className="pb-20 md:pb-0 mobile-safe-pb">
              <ApartmentsTab searchQuery={searchQuery} viewMode={viewMode} filters={filters} />
            </div>
          </TabsContent>
          <TabsContent value="roommates" className="h-full m-0">
            <div className="pb-20 md:pb-0 mobile-safe-pb">
              <RoommatesTab searchQuery={searchQuery} viewMode={viewMode} filters={filters} />
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
