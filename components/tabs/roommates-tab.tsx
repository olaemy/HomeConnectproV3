"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Heart,
  MapPin,
  X,
  ChevronLeft,
  ChevronRight,
  Shield,
  Calendar,
  MoreHorizontal,
  Bookmark,
  Flag,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { VerificationBadge } from "@/components/safety/verification-badge"
import { ReportUserDialog } from "@/components/safety/report-user-dialog"
import { SafeModeToggle } from "@/components/safety/safe-mode-toggle"
import { CompatibilityDisplay } from "@/components/matching/compatibility-display"
import { MatchingAlgorithm } from "@/lib/matching-algorithm"
import { SafetySystem } from "@/lib/safety-system"
import { useMediaQuery } from "@/hooks/use-media-query"
import { useSafeMode } from "@/contexts/safe-mode"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface Roommate {
  id: string
  name: string
  age: number
  location: string
  bio: string
  images: string[]
  budget: [number, number]
  moveInDate: string
  preferences: {
    petFriendly: boolean
    smoking: boolean
    cleanliness: string
    lifestyle: string
  }
  interests: string[]
  lifestyleTags: string[]
  verified: boolean
  verificationLevel: "unverified" | "basic" | "verified" | "premium"
  trustScore: number
}

interface UserPreferences {
  ageRange: [number, number]
  budgetRange: [number, number]
  location: string[]
  lifestyle: {
    cleanliness: number
    socialLevel: number
    workFromHome: boolean
    petFriendly: boolean
    smoking: boolean
  }
  interests: string[]
  dealBreakers: string[]
}

interface UserProfile {
  id: string
  age: number
  budget: number
  location: string
  lifestyle: {
    cleanliness: number
    socialLevel: number
    workFromHome: boolean
    petFriendly: boolean
    smoking: boolean
  }
  interests: string[]
  verificationLevel: "unverified" | "basic" | "verified" | "premium"
  trustScore: number
}

const mockRoommates: Roommate[] = [
  {
    id: "1",
    name: "Sarah Chen",
    age: 24,
    location: "Mission District, SF",
    bio: "Graduate student at UCSF, love cooking and yoga. Looking for a clean, respectful roommate to share a 2BR apartment.",
    images: [
      "/placeholder.svg?height=600&width=400",
      "/placeholder.svg?height=600&width=400",
      "/placeholder.svg?height=600&width=400",
    ],
    budget: [1200, 1800],
    moveInDate: "March 2024",
    preferences: {
      petFriendly: true,
      smoking: false,
      cleanliness: "Very Clean",
      lifestyle: "Quiet",
    },
    interests: ["Cooking", "Yoga", "Reading", "Hiking"],
    lifestyleTags: ["Clean & Organized", "Quiet & Studious", "Pet Lover", "Non-Smoker", "Student"],
    verified: true,
    verificationLevel: "verified",
    trustScore: 92,
  },
  {
    id: "2",
    name: "Marcus Rodriguez",
    age: 27,
    location: "SOMA, SF",
    bio: "Software engineer working remotely. Love gaming, music, and exploring the city. Chill roommate who respects personal space.",
    images: [
      "/placeholder.svg?height=600&width=400",
      "/placeholder.svg?height=600&width=400",
      "/placeholder.svg?height=600&width=400",
    ],
    budget: [1500, 2200],
    moveInDate: "April 2024",
    preferences: {
      petFriendly: false,
      smoking: false,
      cleanliness: "Clean",
      lifestyle: "Social",
    },
    interests: ["Gaming", "Music", "Tech", "Coffee"],
    lifestyleTags: ["Tech Savvy", "Social & Outgoing", "Professional", "Remote Worker", "Gamer"],
    verified: true,
    verificationLevel: "premium",
    trustScore: 88,
  },
]

const mockCurrentUserPreferences: UserPreferences = {
  ageRange: [22, 30] as [number, number],
  budgetRange: [1000, 2000] as [number, number],
  location: ["Mission District", "SOMA", "Castro"],
  lifestyle: {
    cleanliness: 7,
    socialLevel: 5,
    workFromHome: true,
    petFriendly: true,
    smoking: false,
  },
  interests: ["Cooking", "Yoga", "Tech", "Travel"],
  dealBreakers: ["smoking"],
}

const mockCurrentUser: UserProfile = {
  id: "current-user",
  age: 26,
  budget: 1500,
  location: "San Francisco",
  lifestyle: {
    cleanliness: 7,
    socialLevel: 5,
    workFromHome: true,
    petFriendly: true,
    smoking: false,
  },
  interests: ["Cooking", "Yoga", "Tech", "Travel"],
  verificationLevel: "verified" as const,
  trustScore: 85,
}

interface RoommatesTabProps {
  searchQuery?: string
  viewMode?: "grid" | "list"
  filters?: any
}

export function RoommatesTab({ searchQuery, viewMode = "grid", filters }: RoommatesTabProps) {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedProfile, setSelectedProfile] = useState<Roommate | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const { safeMode } = useSafeMode()
  const [filteredRoommates, setFilteredRoommates] = useState<Roommate[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)
  const isDesktop = useMediaQuery("(min-width: 1024px)")
  const [showSafeModeNotification, setShowSafeModeNotification] = useState(true)

  useEffect(() => {
    const filtered = mockRoommates.filter((roommate) => {
      const ok = SafetySystem.isUserSafe(roommate.id, { safeMode, minScore: 50 })
      return ok
    })
    setFilteredRoommates(filtered)
    setCurrentIndex(0)
  }, [safeMode])

  useEffect(() => {
    if (showSafeModeNotification) {
      const timer = setTimeout(() => {
        setShowSafeModeNotification(false)
      }, 5000) // Hide after 5 seconds
      return () => clearTimeout(timer)
    }
  }, [showSafeModeNotification])

  useEffect(() => {
    setShowSafeModeNotification(true)
  }, [safeMode])

  const currentRoommate = filteredRoommates[currentIndex]

  const handleScroll = (direction: "up" | "down") => {
    if (direction === "down" && currentIndex < filteredRoommates.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else if (direction === "up" && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const handleImageNavigation = (direction: "prev" | "next") => {
    if (!selectedProfile) return
    if (direction === "next" && currentImageIndex < selectedProfile.images.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1)
    } else if (direction === "prev" && currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1)
    }
  }

  const compatibility = currentRoommate
    ? MatchingAlgorithm.calculateCompatibility(
        mockCurrentUser,
        {
          id: currentRoommate.id,
          age: currentRoommate.age,
          budget: (currentRoommate.budget[0] + currentRoommate.budget[1]) / 2,
          location: currentRoommate.location,
          lifestyle: {
            cleanliness:
              currentRoommate.preferences.cleanliness === "Very Clean"
                ? 9
                : currentRoommate.preferences.cleanliness === "Clean"
                  ? 7
                  : 5,
            socialLevel:
              currentRoommate.preferences.lifestyle === "Social"
                ? 8
                : currentRoommate.preferences.lifestyle === "Quiet"
                  ? 3
                  : 5,
            workFromHome: true,
            petFriendly: currentRoommate.preferences.petFriendly,
            smoking: currentRoommate.preferences.smoking,
          },
          interests: currentRoommate.interests,
          verificationLevel: currentRoommate.verificationLevel,
          trustScore: currentRoommate.trustScore,
        },
        mockCurrentUserPreferences,
      )
    : null

  useEffect(() => {
    if (isDesktop) return
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      if (e.deltaY > 0) {
        handleScroll("down")
      } else {
        handleScroll("up")
      }
    }
    const scrollElement = scrollRef.current
    if (scrollElement) {
      scrollElement.addEventListener("wheel", handleWheel, { passive: false })
      return () => scrollElement.removeEventListener("wheel", handleWheel)
    }
  }, [currentIndex, filteredRoommates.length, isDesktop])

  if (filteredRoommates.length === 0) {
    return (
      <div className="h-full flex flex-col p-4">
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center">
            <Shield size={48} className="mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-semibold mb-2">No roommates found</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {safeMode ? "Try turning off Safe Mode to see more profiles" : "Check back later for new roommates!"}
            </p>
            {safeMode && (
              <Button onClick={() => router.push("/settings")} variant="outline">
                Turn off Safe Mode
              </Button>
            )}
          </div>
        </div>
      </div>
    )
  }

  if (isDesktop) {
    return (
      <div className="h-full flex flex-col">
        <div className="flex-1 overflow-y-auto scroll-ios">
          {viewMode === "grid" ? (
            <div className="p-4 pb-20 md:pb-4 mobile-safe-pb grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
              {filteredRoommates.map((roommate) => (
                <motion.div
                  key={roommate.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl overflow-hidden shadow-lg bg-white dark:bg-gray-800 cursor-pointer hover:shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] h-[480px] flex flex-col"
                  onClick={() => router.push(`/roommate/${roommate.id}`)}
                >
                  <div className="relative h-64 flex-shrink-0">
                    <img
                      src={roommate.images[0] || "/placeholder.svg"}
                      alt={roommate.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3">
                      <VerificationBadge
                        verificationLevel={roommate.verificationLevel}
                        trustScore={roommate.trustScore}
                        size="sm"
                      />
                    </div>
                    <div className="absolute top-3 left-3" onClick={(e) => e.stopPropagation()}>
                      <ReportUserDialog userId={roommate.id} userName={roommate.name} variant="icon-only" />
                    </div>

                    <div className="absolute bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent w-full">
                      <h3 className="text-white font-bold text-lg line-clamp-1">
                        {roommate.name}, {roommate.age}
                      </h3>
                      <div className="flex items-center justify-between">
                        <p className="text-white/90 text-sm flex items-center line-clamp-1 max-w-[70%]">
                          <MapPin size={12} className="mr-1 flex-shrink-0" />
                          <span className="truncate">{roommate.location}</span>
                        </p>
                        <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-2 py-0.5 rounded-full text-xs font-semibold shadow-md">
                          {Math.floor(Math.random() * 30) + 70}%
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col">
                    <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 mb-3 flex-1">{roommate.bio}</p>

                    <div className="space-y-2 mb-3">
                      {roommate.interests.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {roommate.interests.slice(0, 3).map((interest) => (
                            <Badge
                              key={interest}
                              variant="secondary"
                              className="text-xs px-2 py-0.5 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300"
                            >
                              {interest}
                            </Badge>
                          ))}
                          {roommate.interests.length > 3 && (
                            <Badge
                              variant="secondary"
                              className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                            >
                              +{roommate.interests.length - 3}
                            </Badge>
                          )}
                        </div>
                      )}
                      {roommate.lifestyleTags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {roommate.lifestyleTags.slice(0, 2).map((tag) => (
                            <Badge
                              key={tag}
                              className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 dark:from-purple-900/30 dark:to-pink-900/30 dark:text-purple-300 text-xs px-2 py-0.5"
                            >
                              {tag}
                            </Badge>
                          ))}
                          {roommate.lifestyleTags.length > 2 && (
                            <Badge className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 dark:from-purple-900/30 dark:to-pink-900/30 dark:text-purple-300 text-xs px-2 py-0.5">
                              +{roommate.lifestyleTags.length - 2}
                            </Badge>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-center text-sm pt-2 border-t border-gray-100 dark:border-gray-700 mt-auto">
                      <span className="font-semibold text-green-600 bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-md text-xs">
                        ${roommate.budget[0]}-${roommate.budget[1]}
                      </span>
                      <span className="text-gray-500 text-xs line-clamp-1">{roommate.moveInDate}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="p-4 pb-20 md:pb-4 mobile-safe-pb space-y-4">
              {filteredRoommates.map((roommate, index) => {
                const compatibility = MatchingAlgorithm.calculateCompatibility(
                  mockCurrentUser,
                  {
                    id: roommate.id,
                    age: roommate.age,
                    budget: (roommate.budget[0] + roommate.budget[1]) / 2,
                    location: roommate.location,
                    lifestyle: {
                      cleanliness:
                        roommate.preferences.cleanliness === "Very Clean"
                          ? 9
                          : roommate.preferences.cleanliness === "Clean"
                            ? 7
                            : 5,
                      socialLevel:
                        roommate.preferences.lifestyle === "Social"
                          ? 8
                          : roommate.preferences.lifestyle === "Quiet"
                            ? 3
                            : 5,
                      workFromHome: true,
                      petFriendly: roommate.preferences.petFriendly,
                      smoking: roommate.preferences.smoking,
                    },
                    interests: roommate.interests,
                    verificationLevel: roommate.verificationLevel,
                    trustScore: roommate.trustScore,
                  },
                  mockCurrentUserPreferences,
                )

                return (
                  <motion.div
                    key={roommate.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="cursor-pointer"
                    onClick={() => router.push(`/roommate/${roommate.id}`)}
                  >
                    <Card className="overflow-hidden bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row h-auto sm:h-64">
                      <div className="relative w-full sm:w-80 h-48 sm:h-full flex-shrink-0">
                        <img
                          src={roommate.images[0] || "/placeholder.svg"}
                          alt={roommate.name}
                          className="w-full h-full object-cover"
                        />

                        <div className="absolute top-3 left-3">
                          <VerificationBadge
                            verificationLevel={roommate.verificationLevel}
                            trustScore={roommate.trustScore}
                            size="sm"
                          />
                        </div>

                        <div className="absolute top-3 right-3">
                          <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-semibold">
                            {Math.round(compatibility * 100)}%
                          </Badge>
                        </div>

                        <div className="absolute bottom-3 left-3">
                          <Badge className="bg-black/70 text-white font-bold text-xs">
                            ${roommate.budget[0]}-${roommate.budget[1]}
                          </Badge>
                        </div>
                      </div>

                      <div className="flex-1 p-4 flex flex-col justify-between">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h3 className="text-lg font-bold">
                              {roommate.name}, {roommate.age}
                            </h3>
                            <div className="flex items-center text-gray-600 dark:text-gray-400 mb-2">
                              <MapPin size={14} className="mr-1 flex-shrink-0" />
                              <span className="text-sm truncate max-w-[200px]">{roommate.location}</span>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 text-sm line-clamp-2 mb-3">{roommate.bio}</p>
                          </div>

                          <div className="flex items-center gap-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Heart size={20} className="text-gray-400 hover:text-red-500" />
                            </motion.button>

                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="h-8 w-8 p-0"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <MoreHorizontal size={16} />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                  <Bookmark size={16} className="mr-2" />
                                  Save
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                  <Flag size={16} className="mr-2" />
                                  Report
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>

                        <div className="space-y-2 mb-3">
                          {roommate.interests.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {roommate.interests.slice(0, 4).map((interest) => (
                                <Badge key={interest} variant="secondary" className="text-xs px-2 py-0.5">
                                  {interest}
                                </Badge>
                              ))}
                              {roommate.interests.length > 4 && (
                                <Badge variant="secondary" className="text-xs px-2 py-0.5">
                                  +{roommate.interests.length - 4}
                                </Badge>
                              )}
                            </div>
                          )}
                          {roommate.lifestyleTags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {roommate.lifestyleTags.slice(0, 3).map((tag) => (
                                <Badge
                                  key={tag}
                                  className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 text-xs px-2 py-0.5"
                                >
                                  {tag}
                                </Badge>
                              ))}
                              {roommate.lifestyleTags.length > 3 && (
                                <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 text-xs px-2 py-0.5">
                                  +{roommate.lifestyleTags.length - 3}
                                </Badge>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-gray-800 mt-auto">
                          <div className="flex items-center text-sm text-gray-500">
                            <Calendar size={14} className="mr-1" />
                            <span>Available {roommate.moveInDate}</span>
                          </div>

                          <Button
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              router.push(`/roommate/${roommate.id}`)
                            }}
                            className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 transition-all duration-200"
                          >
                            View Profile
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="h-full overflow-hidden relative">
      <AnimatePresence>
        {showSafeModeNotification && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute top-4 left-4 right-4 z-20 bg-white/20 dark:bg-gray-900/20 backdrop-blur-md border border-white/30 dark:border-gray-700/30 rounded-2xl p-3 shadow-lg"
            onClick={() => setShowSafeModeNotification(false)}
          >
            <div className="flex items-center justify-between">
              <SafeModeToggle enabled={safeMode} />
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setShowSafeModeNotification(false)
                }}
                className="ml-2 p-1 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
              >
                <X size={16} className="text-gray-600 dark:text-gray-300" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div ref={scrollRef} className="h-full snap-y snap-mandatory overflow-y-auto scrollbar-hide">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.3 }}
            className="h-full snap-start flex flex-col"
          >
            <div
              className="relative h-2/3 bg-gradient-to-b from-transparent to-black/20 cursor-pointer"
              onClick={() => router.push(`/roommate/${currentRoommate.id}`)}
            >
              <img
                src={currentRoommate.images[0] || "/placeholder.svg"}
                alt={currentRoommate.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4">
                <VerificationBadge
                  verificationLevel={currentRoommate.verificationLevel}
                  trustScore={currentRoommate.trustScore}
                />
              </div>
              <div className="absolute top-4 left-4" onClick={(e) => e.stopPropagation()}>
                <ReportUserDialog userId={currentRoommate.id} userName={currentRoommate.name} variant="icon-only" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-white">
                <h2 className="text-2xl font-bold">
                  {currentRoommate.name}, {currentRoommate.age}
                </h2>
                <div className="flex items-center mt-1">
                  <MapPin size={16} className="mr-1" />
                  <span className="text-sm">{currentRoommate.location}</span>
                </div>
              </div>
            </div>
            <div className="flex-1 p-4 pb-20 md:pb-4 mobile-safe-pb bg-white dark:bg-gray-900 overflow-y-auto">
              {compatibility && (
                <div className="mb-4">
                  <CompatibilityDisplay compatibility={compatibility} />
                </div>
              )}
              <p className="text-gray-700 dark:text-gray-300 mb-4">{currentRoommate.bio}</p>
              <div className="space-y-3 mb-4">
                {currentRoommate.interests.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Interests</h4>
                    <div className="flex flex-wrap gap-2">
                      {currentRoommate.interests.map((interest) => (
                        <Badge key={interest} variant="secondary" className="text-xs px-2 py-0.5">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                {currentRoommate.lifestyleTags.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Lifestyle</h4>
                    <div className="flex flex-wrap gap-2">
                      {currentRoommate.lifestyleTags.map((tag) => (
                        <Badge
                          key={tag}
                          className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300 text-xs px-2 py-0.5"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="flex space-x-3 mt-6">
                <Button variant="outline" size="lg" className="flex-1 bg-transparent">
                  <X size={20} className="mr-2" /> Pass
                </Button>
                <Button
                  size="lg"
                  className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700"
                >
                  <Heart size={20} className="mr-2" /> Like
                </Button>
              </div>
              <div className="flex justify-center mt-4">
                <ReportUserDialog userId={currentRoommate.id} userName={currentRoommate.name} variant="compact" />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <AnimatePresence>
        {selectedProfile && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black"
            onClick={() => setSelectedProfile(null)}
          >
            <div className="relative h-full">
              <button
                onClick={() => setSelectedProfile(null)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white"
              >
                <X size={24} />
              </button>
              <div className="relative h-full">
                <img
                  src={selectedProfile.images[currentImageIndex] || "/placeholder.svg"}
                  alt={`${selectedProfile.name} - ${currentImageIndex + 1}`}
                  className="w-full h-full object-cover"
                />
                {currentImageIndex > 0 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleImageNavigation("prev")
                    }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white"
                  >
                    <ChevronLeft size={24} />
                  </button>
                )}
                {currentImageIndex < selectedProfile.images.length - 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleImageNavigation("next")
                    }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white"
                  >
                    <ChevronRight size={24} />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
