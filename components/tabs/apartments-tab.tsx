"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, MapPin, BedDouble, Bath, Square, Calendar, Building, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ReportUserDialog } from "@/components/safety/report-user-dialog"
import { SafetySystem } from "@/lib/safety-system"
import { useMediaQuery } from "@/hooks/use-media-query"
import { useSafeMode } from "@/contexts/safe-mode"

interface Agent {
  name: string
  avatar: string
  verified: boolean
  rating: number
  totalReviews: number
}

interface RegularUser {
  name: string
  avatar: string
  verified: boolean
  verificationLevel: "unverified" | "basic" | "verified" | "premium"
  memberSince: string
  bio: string
}

interface Manager {
  id: string
  name: string
  avatar: string
  verified: boolean
  isAgent: boolean
}

// Dummy manager mapping based on manager_id
const dummyManagers: Record<string, Manager> = {
  "mgr-1": {
    id: "mgr-1",
    name: "Maria Santos-Rodriguez",
    avatar: "/placeholder.svg?height=60&width=60",
    verified: true,
    isAgent: true,
  },
  "mgr-2": {
    id: "mgr-2",
    name: "Jonathan Chen",
    avatar: "/placeholder.svg?height=60&width=60",
    verified: true,
    isAgent: true,
  },
  "mgr-3": {
    id: "mgr-3",
    name: "Alexander Rodriguez-Kim",
    avatar: "/placeholder.svg?height=60&width=60",
    verified: true,
    isAgent: false, // Self-managing owner
  },
  "mgr-4": {
    id: "mgr-4",
    name: "Sarah Kim-Williams",
    avatar: "/placeholder.svg?height=60&width=60",
    verified: false,
    isAgent: false, // Self-managing owner
  },
}

interface Apartment {
  id: string
  title: string
  price: number
  location: string
  bedrooms: number
  bathrooms: number
  sqft: number
  images: string[]
  amenities: string[]
  available: string
  description: string
  postedBy: "agent" | "user"
  agent?: Agent
  user?: RegularUser
  manager_id: string
  owner_id?: string
  liked: boolean
  featured?: boolean
}

const mockApartments: Apartment[] = [
  {
    id: "1",
    title: "Modern 2BR in Mission District",
    price: 3200,
    location: "Mission District, SF",
    bedrooms: 2,
    bathrooms: 1,
    sqft: 900,
    images: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
    ],
    amenities: ["In-unit Laundry", "Parking", "Pet Friendly", "Gym"],
    available: "March 15, 2024",
    description: "Beautiful modern apartment with hardwood floors and stainless steel appliances.",
    postedBy: "agent",
    agent: {
      name: "Maria Santos-Rodriguez",
      avatar: "/placeholder.svg?height=60&width=60",
      verified: true,
      rating: 4.8,
      totalReviews: 127,
    },
    manager_id: "mgr-1",
    liked: false,
    featured: true,
  },
  {
    id: "2",
    title: "Luxury Studio in SOMA",
    price: 2800,
    location: "SOMA, SF",
    bedrooms: 0,
    bathrooms: 1,
    sqft: 650,
    images: ["/placeholder.svg?height=400&width=600", "/placeholder.svg?height=400&width=600"],
    amenities: ["Concierge", "Rooftop Deck", "Gym", "Pool"],
    available: "April 1, 2024",
    description: "Stunning luxury studio with city views and premium finishes.",
    postedBy: "agent",
    agent: {
      name: "Jonathan Chen",
      avatar: "/placeholder.svg?height=60&width=60",
      verified: true,
      rating: 4.9,
      totalReviews: 89,
    },
    manager_id: "mgr-2",
    liked: false,
  },
  {
    id: "3",
    title: "Charming 1BR in Castro",
    price: 2600,
    location: "Castro District, SF",
    bedrooms: 1,
    bathrooms: 1,
    sqft: 750,
    images: [
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
      "/placeholder.svg?height=400&width=600",
    ],
    amenities: ["Hardwood Floors", "Bay Windows", "Garden Access"],
    available: "March 30, 2024",
    description: "Cozy apartment with character in vibrant Castro District.",
    postedBy: "user",
    user: {
      name: "Alexander Rodriguez-Kim",
      avatar: "/placeholder.svg?height=60&width=60",
      verified: true,
      verificationLevel: "verified",
      memberSince: "January 2023",
      bio: "Software engineer looking to sublet while traveling for work.",
    },
    manager_id: "mgr-3",
    owner_id: "mgr-3",
    liked: false,
  },
  {
    id: "4",
    title: "Spacious 2BR in Noe Valley",
    price: 3400,
    location: "Noe Valley, SF",
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1100,
    images: ["/placeholder.svg?height=400&width=600", "/placeholder.svg?height=400&width=600"],
    amenities: ["Private Patio", "In-unit Laundry", "Fireplace"],
    available: "April 15, 2024",
    description: "Beautiful apartment with private patio in quiet neighborhood.",
    postedBy: "user",
    user: {
      name: "Sarah Kim-Williams",
      avatar: "/placeholder.svg?height=60&width=60",
      verified: false,
      verificationLevel: "basic",
      memberSince: "March 2023",
      bio: "Moving to New York, looking for responsible tenants.",
    },
    manager_id: "mgr-4",
    owner_id: "mgr-4",
    liked: false,
  },
]

interface ApartmentsTabProps {
  searchQuery?: string
  viewMode?: "grid" | "list"
  filters?: {
    priceRange: string
    bedrooms: string
    amenities: string[]
    location: string
    availableDate: string
  }
}

export function ApartmentsTab({
  searchQuery = "",
  viewMode = "grid",
  filters = {
    priceRange: "",
    bedrooms: "",
    amenities: [],
    location: "",
    availableDate: "",
  },
}: ApartmentsTabProps = {}) {
  const router = useRouter()
  const [apartments, setApartments] = useState<Apartment[]>([])
  const { safeMode } = useSafeMode()
  const isDesktop = useMediaQuery("(min-width: 1024px)")

  const getManagerInfo = (managerId: string) => {
    return (
      dummyManagers[managerId] || {
        id: managerId,
        name: "Property Manager",
        avatar: "/placeholder.svg?height=60&width=60",
        verified: false,
        isAgent: true,
      }
    )
  }

  useEffect(() => {
    const filtered = mockApartments.filter((apartment) => {
      // Search filter
      const matchesSearch =
        apartment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        apartment.location.toLowerCase().includes(searchQuery.toLowerCase())

      if (!matchesSearch) return false

      const manager = getManagerInfo(apartment.manager_id)
      const ok = SafetySystem.isUserSafe(manager.name || apartment.id, { safeMode, minScore: 50 })
      return ok
    })

    setApartments(filtered)
  }, [searchQuery, safeMode, filters])

  const handleLike = (apartmentId: string) => {
    setApartments((prev) => prev.map((apt) => (apt.id === apartmentId ? { ...apt, liked: !apt.liked } : apt)))
  }

  const handleApartmentClick = (apartmentId: string) => {
    router.push(`/apartment/${apartmentId}`)
  }

  const handleContactManager = (managerId: string, contactType: "chat" | "call") => {
    const manager = getManagerInfo(managerId)
    // Navigate to manager's profile page
    if (manager.isAgent) {
      router.push(`/agent-profile/${manager.name.toLowerCase().replace(/\s+/g, "-")}`)
    } else {
      router.push(`/user-profile/${manager.name.toLowerCase().replace(/\s+/g, "-")}`)
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex-1 overflow-y-auto scroll-ios">
        <div className="p-4 pb-safe">
          {apartments.length === 0 ? (
            <div className="flex items-center justify-center min-h-[60vh]">
              <div className="text-center">
                <Building size={48} className="mx-auto mb-4 text-gray-400" />
                <h3 className="text-xl font-semibold mb-2">No apartments found</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {searchQuery ? "Try adjusting your search terms" : "Check back later for new listings!"}
                </p>
                {safeMode && (
                  <Button onClick={() => router.push("/settings")} variant="outline" className="min-h-[44px]">
                    Turn off Safe Mode
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div
              className={`grid gap-6 ${
                viewMode === "list" ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              }`}
            >
              <AnimatePresence>
                {apartments.map((apartment) => {
                  const manager = getManagerInfo(apartment.manager_id)

                  return (
                    <motion.div
                      key={apartment.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      layout
                      transition={{ duration: 0.2 }}
                    >
                      <Card
                        className={`overflow-hidden bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer group ${
                          viewMode === "list" ? "flex flex-col sm:flex-row h-auto sm:h-64" : "h-[520px] flex flex-col"
                        }`}
                      >
                        <div
                          className={`relative ${
                            viewMode === "list" ? "w-full sm:w-80 h-48 sm:h-full flex-shrink-0" : "h-48 flex-shrink-0"
                          }`}
                          onClick={() => handleApartmentClick(apartment.id)}
                        >
                          <img
                            src={apartment.images[0] || "/placeholder.svg"}
                            alt={apartment.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />

                          {apartment.featured && (
                            <div className="absolute top-2 left-2">
                              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold px-2 py-1 shadow-md text-xs">
                                ⭐ Featured
                              </Badge>
                            </div>
                          )}

                          <div className="absolute top-2 right-2" onClick={(e) => e.stopPropagation()}>
                            <ReportUserDialog
                              userId={manager.id}
                              userName={manager.name}
                              variant="icon-only"
                              icon="dots"
                            />
                          </div>

                          <div className="absolute bottom-2 left-2">
                            {manager.verified && manager.isAgent && (
                              <Badge className="bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold px-2 py-1 shadow-md text-xs">
                                <Building size={10} className="mr-1" />✓ Agent
                              </Badge>
                            )}
                            {manager.verified && !manager.isAgent && (
                              <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold px-2 py-1 shadow-md text-xs">
                                <Building size={10} className="mr-1" />✓ Manager
                              </Badge>
                            )}
                            {!manager.verified && (
                              <Badge className="bg-gradient-to-r from-gray-500 to-gray-600 text-white font-semibold px-2 py-1 shadow-md text-xs">
                                <Building size={10} className="mr-1" />
                                Manager
                              </Badge>
                            )}
                          </div>

                          <div className="absolute bottom-2 right-2 flex items-center space-x-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                // Handle save functionality
                              }}
                              className="min-w-[44px] min-h-[44px] p-2 bg-black/20 hover:bg-black/30 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 flex items-center justify-center"
                              title="Save"
                            >
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-white">
                                <path
                                  d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                handleLike(apartment.id)
                              }}
                              className="min-w-[44px] min-h-[44px] p-2 bg-black/20 hover:bg-black/30 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 flex items-center justify-center"
                              title="Like"
                            >
                              <Heart
                                size={16}
                                className={`${apartment.liked ? "fill-current text-red-500" : "text-white"} transition-colors duration-200`}
                              />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                // Handle share functionality
                              }}
                              className="min-w-[44px] min-h-[44px] p-2 bg-black/20 hover:bg-black/30 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 flex items-center justify-center"
                              title="Share"
                            >
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-white">
                                <path
                                  d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <polyline
                                  points="16,6 12,2 8,6"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <line
                                  x1="12"
                                  y1="2"
                                  x2="12"
                                  y2="15"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                handleContactManager(apartment.manager_id, "chat")
                              }}
                              className="min-w-[44px] min-h-[44px] p-2 bg-black/20 hover:bg-black/30 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 flex items-center justify-center"
                              title="Chat"
                            >
                              <MessageCircle size={16} className="text-white" />
                            </button>
                          </div>

                          <div className="absolute top-2 right-12">
                            <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold px-2 py-1 shadow-md text-sm">
                              ${apartment.price.toLocaleString()}/mo
                            </Badge>
                          </div>
                        </div>

                        <div
                          className={`p-3 sm:p-4 flex-1 flex flex-col ${viewMode === "list" ? "justify-between" : ""}`}
                          onClick={() => handleApartmentClick(apartment.id)}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-semibold text-base sm:text-lg line-clamp-1 text-gray-900 dark:text-white pr-2">
                              {apartment.title}
                            </h3>
                          </div>

                          <div className="flex items-center text-gray-600 dark:text-gray-400 mb-2">
                            <MapPin size={12} className="mr-1 flex-shrink-0" />
                            <span className="text-xs sm:text-sm line-clamp-1">{apartment.location}</span>
                          </div>

                          <div className="flex items-center justify-between text-xs sm:text-sm mb-2 py-1.5 px-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                            <div className="flex items-center space-x-2 sm:space-x-4">
                              <div className="flex items-center">
                                <BedDouble size={12} className="mr-1 text-blue-500" />
                                <span className="font-medium">{apartment.bedrooms || "Studio"}</span>
                              </div>
                              <div className="flex items-center">
                                <Bath size={12} className="mr-1 text-green-500" />
                                <span className="font-medium">{apartment.bathrooms}</span>
                              </div>
                              <div className="flex items-center">
                                <Square size={12} className="mr-1 text-purple-500" />
                                <span className="font-medium">{apartment.sqft} sqft</span>
                              </div>
                            </div>
                          </div>

                          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 line-clamp-3 mb-2 flex-1">
                            {apartment.description}
                          </p>

                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center text-xs text-gray-500">
                              <Calendar size={12} className="mr-1" />
                              <span className="line-clamp-1">Available {apartment.available}</span>
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-3">
                            {/* Left block - manager chip */}
                            <div className="min-w-0 flex items-center gap-2">
                              <img
                                src={manager.avatar || "/placeholder.svg"}
                                alt="Property Manager"
                                className="w-8 h-8 rounded-full flex-shrink-0 border border-gray-200 dark:border-gray-700"
                              />
                              <div className="min-w-0">
                                <div className="truncate text-sm font-medium">{manager.name}</div>
                                <div className="text-xs text-gray-500">Property Manager</div>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1 mt-2 pt-2 border-t border-gray-100 dark:border-gray-800">
                            {apartment.amenities.slice(0, 3).map((amenity, index) => (
                              <Badge
                                key={index}
                                variant="secondary"
                                className="text-xs px-1.5 py-0.5 bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300"
                              >
                                {amenity}
                              </Badge>
                            ))}
                            {apartment.amenities.length > 3 && (
                              <Badge
                                variant="secondary"
                                className="text-xs px-1.5 py-0.5 bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                              >
                                +{apartment.amenities.length - 3}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
