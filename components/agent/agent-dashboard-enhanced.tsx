"use client"

import { useState, useEffect } from "react"
import { MessageCircle, Eye, Calendar, DollarSign, Home, Mail, Clock, Award, BarChart3 } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { motion } from "framer-motion"

interface DashboardStats {
  totalProperties: number
  availableProperties: number
  totalViews: number
  totalInquiries: number
  monthlyRevenue: number
  responseRate: number
  averageRating: number
  totalReviews: number
}

interface RecentActivity {
  id: string
  type: "inquiry" | "view" | "message" | "booking"
  property: string
  client: string
  time: string
  status: "new" | "responded" | "pending"
}

const mockStats: DashboardStats = {
  totalProperties: 12,
  availableProperties: 8,
  totalViews: 1247,
  totalInquiries: 89,
  monthlyRevenue: 15600,
  responseRate: 94,
  averageRating: 4.8,
  totalReviews: 127,
}

const mockRecentActivity: RecentActivity[] = [
  {
    id: "1",
    type: "inquiry",
    property: "Modern 2BR in Mission District",
    client: "Sarah Johnson",
    time: "2 hours ago",
    status: "new",
  },
  {
    id: "2",
    type: "message",
    property: "Luxury Studio in SOMA",
    client: "David Kim",
    time: "4 hours ago",
    status: "responded",
  },
  {
    id: "3",
    type: "view",
    property: "Cozy Studio in Castro",
    client: "Anonymous",
    time: "6 hours ago",
    status: "new",
  },
  {
    id: "4",
    type: "booking",
    property: "Penthouse 2BR with Views",
    client: "Emily Chen",
    time: "1 day ago",
    status: "pending",
  },
]

const mockUpcomingTasks = [
  { id: "1", task: "Property showing at 2 PM", property: "Modern 2BR in Mission District", time: "Today" },
  { id: "2", task: "Follow up with Sarah Johnson", property: "Luxury Studio in SOMA", time: "Tomorrow" },
  { id: "3", task: "Update property photos", property: "Cozy Studio in Castro", time: "This week" },
]

export function AgentDashboardEnhanced() {
  const [timeRange, setTimeRange] = useState<"week" | "month" | "quarter">("month")
  const [scrollPosition, setScrollPosition] = useState(0)
  const [isNearEnd, setIsNearEnd] = useState(false)

  useEffect(() => {
    const handleScroll = (e: Event) => {
      const target = e.target as HTMLElement
      const scrollTop = target.scrollTop
      const scrollHeight = target.scrollHeight
      const clientHeight = target.clientHeight

      setScrollPosition(scrollTop)
      setIsNearEnd(scrollTop + clientHeight >= scrollHeight - 100)
    }

    const scrollContainer = document.querySelector(".scroll-ios")
    scrollContainer?.addEventListener("scroll", handleScroll)
    return () => scrollContainer?.removeEventListener("scroll", handleScroll)
  }, [])

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "inquiry":
        return <MessageCircle size={16} className="text-blue-500" />
      case "view":
        return <Eye size={16} className="text-green-500" />
      case "message":
        return <Mail size={16} className="text-purple-500" />
      case "booking":
        return <Calendar size={16} className="text-orange-500" />
      default:
        return <Clock size={16} className="text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "new":
        return "bg-red-500"
      case "responded":
        return "bg-green-500"
      case "pending":
        return "bg-yellow-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="h-full overflow-y-auto scroll-ios relative">
      <div className="sticky top-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200/50 dark:border-gray-800/50">
        <div className="p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Dashboard
              </h1>
              <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                Welcome back! Here's your business overview
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant={timeRange === "week" ? "default" : "outline"}
                size="sm"
                onClick={() => setTimeRange("week")}
                className="min-h-[44px] min-w-[44px] text-xs sm:text-sm transition-all duration-200 hover:scale-105 active:scale-95"
              >
                Week
              </Button>
              <Button
                variant={timeRange === "month" ? "default" : "outline"}
                size="sm"
                onClick={() => setTimeRange("month")}
                className="min-h-[44px] min-w-[44px] text-xs sm:text-sm transition-all duration-200 hover:scale-105 active:scale-95"
              >
                Month
              </Button>
              <Button
                variant={timeRange === "quarter" ? "default" : "outline"}
                size="sm"
                onClick={() => setTimeRange("quarter")}
                className="min-h-[44px] min-w-[44px] text-xs sm:text-sm transition-all duration-200 hover:scale-105 active:scale-95"
              >
                Quarter
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6 pb-safe space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-0 h-[120px] hover:from-blue-100 hover:to-blue-200 dark:hover:from-blue-800/30 dark:hover:to-blue-700/30 transition-all duration-300">
            <CardContent className="p-4 h-full flex items-center">
              <div className="flex items-center justify-between w-full">
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Total Properties</p>
                  <p
                    className="text-xl sm:text-2xl font-bold text-blue-700 dark:text-blue-300 truncate"
                    title={mockStats.totalProperties.toString()}
                  >
                    {mockStats.totalProperties}
                  </p>
                  <p
                    className="text-xs text-blue-600 dark:text-blue-400 line-clamp-1"
                    title={`${mockStats.availableProperties} available`}
                  >
                    {mockStats.availableProperties} available
                  </p>
                </div>
                <Home className="h-6 w-6 sm:h-8 sm:w-8 text-blue-500 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-0 h-[120px] hover:from-green-100 hover:to-green-200 dark:hover:from-green-800/30 dark:hover:to-green-700/30 transition-all duration-300">
            <CardContent className="p-4 h-full flex items-center">
              <div className="flex items-center justify-between w-full">
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-green-600 dark:text-green-400 font-medium">Monthly Revenue</p>
                  <p className="text-xl sm:text-2xl font-bold text-green-700 dark:text-green-300">
                    ${mockStats.monthlyRevenue.toLocaleString()}
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400">+12% from last month</p>
                </div>
                <DollarSign className="h-6 w-6 sm:h-8 sm:w-8 text-green-500 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-0 h-[120px] hover:from-purple-100 hover:to-purple-200 dark:hover:from-purple-800/30 dark:hover:to-purple-700/30 transition-all duration-300">
            <CardContent className="p-4 h-full flex items-center">
              <div className="flex items-center justify-between w-full">
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">Total Views</p>
                  <p
                    className="text-xl sm:text-2xl font-bold text-purple-700 dark:text-purple-300 truncate"
                    title={mockStats.totalViews.toString()}
                  >
                    {mockStats.totalViews.toLocaleString()}
                  </p>
                  <p
                    className="text-xs text-purple-600 dark:text-purple-400 line-clamp-1"
                    title={`${mockStats.availableProperties} available`}
                  >
                    {mockStats.availableProperties} available
                  </p>
                </div>
                <Eye className="h-6 w-6 sm:h-8 sm:w-8 text-purple-500 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-0 h-[120px] hover:from-orange-100 hover:to-orange-200 dark:hover:from-orange-800/30 dark:hover:to-orange-700/30 transition-all duration-300">
            <CardContent className="p-4 h-full flex items-center">
              <div className="flex items-center justify-between w-full">
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-orange-600 dark:text-orange-400 font-medium">Inquiries</p>
                  <p
                    className="text-xl sm:text-2xl font-bold text-orange-700 dark:text-orange-300 truncate"
                    title={mockStats.totalInquiries.toString()}
                  >
                    {mockStats.totalInquiries}
                  </p>
                  <p
                    className="text-xs text-orange-600 dark:text-orange-400 line-clamp-1"
                    title={`${mockStats.availableProperties} available`}
                  >
                    {mockStats.availableProperties} available
                  </p>
                </div>
                <MessageCircle className="h-6 w-6 sm:h-8 sm:w-8 text-orange-500 flex-shrink-0 transition-transform duration-200 group-hover:scale-110" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Performance Metrics */}
          <div className="lg:col-span-2 space-y-6">
            {/* Performance Overview */}
            <Card className="hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-base sm:text-lg">
                  <BarChart3 size={20} className="mr-2 text-blue-500" />
                  <span className="truncate" title="Performance Overview">
                    Performance Overview
                  </span>
                </CardTitle>
                <CardDescription className="text-sm">Your key performance indicators</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Response Rate</span>
                      <span className="text-sm text-gray-600">{mockStats.responseRate}%</span>
                    </div>
                    <Progress value={mockStats.responseRate} className="h-2" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Client Satisfaction</span>
                      <span className="text-sm text-gray-600">{mockStats.averageRating}/5.0</span>
                    </div>
                    <Progress value={(mockStats.averageRating / 5) * 100} className="h-2" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t">
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold text-blue-600">{mockStats.totalReviews}</div>
                    <div className="text-xs sm:text-sm text-gray-600">Total Reviews</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold text-green-600">96%</div>
                    <div className="text-xs sm:text-sm text-gray-600">Positive Reviews</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl sm:text-2xl font-bold text-purple-600">2.1h</div>
                    <div className="text-xs sm:text-sm text-gray-600">Avg Response</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-base sm:text-lg">
                  <Clock size={20} className="mr-2 text-green-500" />
                  <span className="truncate" title="Recent Activity">
                    Recent Activity
                  </span>
                </CardTitle>
                <CardDescription className="text-sm">Latest interactions with your properties</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRecentActivity.map((activity) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      whileHover={{ scale: 1.02, backgroundColor: "rgba(139, 92, 246, 0.05)" }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer transition-all duration-200"
                    >
                      <div className="flex items-center space-x-3 min-w-0 flex-1">
                        {getActivityIcon(activity.type)}
                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-sm line-clamp-1" title={activity.client}>
                            {activity.client}
                          </p>
                          <p
                            className="text-xs text-gray-600 dark:text-gray-400 line-clamp-1"
                            title={activity.property}
                          >
                            {activity.property}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 flex-shrink-0">
                        <span className="text-xs text-gray-500">{activity.time}</span>
                        <div className={`w-2 h-2 rounded-full ${getStatusColor(activity.status)} animate-pulse`} />
                      </div>
                    </motion.div>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4 bg-transparent min-h-[44px] hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  View All Activity
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 min-h-[44px] transition-all duration-200 hover:scale-105 active:scale-95 hover:shadow-lg">
                  <Home size={16} className="mr-2" />
                  <span className="truncate">Add New Property</span>
                </Button>
                <Button
                  variant="outline"
                  className="w-full bg-transparent min-h-[44px] hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  <MessageCircle size={16} className="mr-2" />
                  <span className="truncate">View Messages</span>
                </Button>
                <Button
                  variant="outline"
                  className="w-full bg-transparent min-h-[44px] hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 dark:hover:from-purple-900/20 dark:hover:to-pink-900/20 transition-all duration-200 hover:scale-105 active:scale-95"
                >
                  <Calendar size={16} className="mr-2" />
                  <span className="truncate">Schedule Showing</span>
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Tasks */}
            <Card className="hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-base sm:text-lg">
                  <Calendar size={20} className="mr-2 text-orange-500" />
                  Upcoming Tasks
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockUpcomingTasks.map((task) => (
                    <div key={task.id} className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <p className="font-medium text-sm line-clamp-2">{task.task}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-1">{task.property}</p>
                      <Badge variant="outline" className="mt-2 text-xs">
                        {task.time}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Profile Completion */}
            <Card className="hover:shadow-2xl transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center text-base sm:text-lg">
                  <Award size={20} className="mr-2 text-yellow-500" />
                  Profile Strength
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Profile Completion</span>
                    <span className="text-sm font-medium">85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center text-green-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0" />
                      <span className="line-clamp-1">Profile photo added</span>
                    </div>
                    <div className="flex items-center text-green-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0" />
                      <span className="line-clamp-1">License verified</span>
                    </div>
                    <div className="flex items-center text-yellow-600">
                      <div className="w-2 h-2 bg-yellow-500 rounded-full mr-2 flex-shrink-0" />
                      <span className="line-clamp-1">Add more specialties</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {!isNearEnd && (
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white/80 to-transparent dark:from-gray-900/80 pointer-events-none" />
      )}
    </div>
  )
}
