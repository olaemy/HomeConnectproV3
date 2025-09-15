"use client"
import { useState } from "react"
import { WithRoleHint } from "@/components/with-role-hint"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { InviteManagerDialog } from "@/components/invite-manager-dialog"
import { InviteTenantDialog } from "@/components/invite-tenant-dialog"
import { useRole } from "@/hooks/use-role"
import {
  Building2,
  Users,
  DollarSign,
  Eye,
  MessageSquare,
  Settings,
  Plus,
  Search,
  Bell,
  Megaphone,
  Wrench,
  UserPlus,
  BarChart3,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Bed,
  Bath,
  Square,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  Calendar,
  Target,
  Percent,
} from "lucide-react"

const mockData = {
  overview: {
    totalProperties: 3,
    activeProperties: 2,
    totalTenants: 4,
    occupancyRate: 85,
    monthlyRevenue: 8400,
    totalInquiries: 27,
    pendingMaintenance: 2,
  },
  properties: [
    {
      id: "1",
      title: "Cozy Studio in Mission District",
      location: "Mission District, SF",
      price: 2400,
      bedrooms: 1,
      bathrooms: 1,
      sqft: 650,
      status: "active",
      occupancy: "occupied",
      tenant: "Sarah Johnson",
      views: 124,
      inquiries: 8,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      id: "2",
      title: "Spacious 2BR Apartment",
      location: "SOMA, SF",
      price: 3200,
      bedrooms: 2,
      bathrooms: 2,
      sqft: 900,
      status: "active",
      occupancy: "vacant",
      tenant: null,
      views: 89,
      inquiries: 15,
      image: "/placeholder.svg?height=200&width=300",
    },
  ],
  tenants: {
    active: [
      {
        id: "1",
        name: "Sarah Johnson",
        avatar: "/placeholder.svg?height=40&width=40",
        property: "Mission District Studio",
        unit: "Unit 4B",
        rentAmount: 2400,
        leaseStart: "Jan 2024",
        leaseEnd: "Dec 2024",
        status: "Active",
        phone: "+1 (555) 123-4567",
        email: "sarah.j@email.com",
      },
    ],
    pending: [
      {
        id: "1",
        inviteCode: "INV-ABC123",
        property: "SOMA Apartment",
        sentDate: "2 days ago",
        expiresIn: "5 days",
        status: "Pending",
      },
    ],
    ended: [
      {
        id: "1",
        name: "Mike Chen",
        property: "Castro Apartment",
        endDate: "Dec 2023",
        reason: "Lease Expired",
      },
    ],
  },
  maintenance: [
    {
      id: "1",
      title: "Leaky Faucet in Kitchen",
      property: "Mission District Studio",
      tenant: "Sarah Johnson",
      priority: "medium",
      status: "open",
      createdAt: "2 days ago",
      description: "Kitchen faucet has been dripping constantly",
      photos: ["/placeholder.svg?height=100&width=100"],
    },
    {
      id: "2",
      title: "HVAC Not Working",
      property: "SOMA Apartment",
      tenant: "System",
      priority: "high",
      status: "in-progress",
      createdAt: "1 week ago",
      assignedTo: "ABC Maintenance Co.",
    },
  ],
  leads: [
    {
      id: "1",
      name: "Alex Rodriguez",
      email: "alex.r@email.com",
      phone: "+1 (555) 987-6543",
      property: "SOMA Apartment",
      source: "Marketplace",
      status: "new",
      createdAt: "1 hour ago",
      message: "Interested in viewing the apartment this weekend",
    },
  ],
}

export default function MyPropertiesModule() {
  const [activeTab, setActiveTab] = useState("overview")
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const router = useRouter()
  const { role } = useRole()

  const renderOverview = () => (
    <div className="space-y-6 sm:space-y-8">
      {role === "owner" && (
        <Card className="border-orange-200 bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20">
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="p-3 bg-orange-100 dark:bg-orange-900/40 rounded-full flex-shrink-0">
                <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-orange-900 dark:text-orange-100 mb-1 text-sm sm:text-base">
                  Assign a Property Manager
                </h3>
                <p className="text-xs sm:text-sm text-orange-700 dark:text-orange-200">
                  Protect your privacy by assigning a manager to handle tenant communications.
                </p>
              </div>
              <Button size="sm" variant="outline" className="bg-white hover:bg-orange-50 min-h-[44px] w-full sm:w-auto">
                Learn More
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card className="p-3 sm:p-4 hover:shadow-md transition-shadow h-[120px]">
          <div className="flex items-center gap-2 sm:gap-3 h-full">
            <div className="p-2 bg-purple-100 dark:bg-purple-900/40 rounded-lg flex-shrink-0">
              <Building2 className="w-4 h-4 text-purple-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide line-clamp-1">Properties</p>
              <p className="text-lg sm:text-xl font-bold">{mockData.overview.totalProperties}</p>
              <p className="text-xs text-green-600 line-clamp-1">{mockData.overview.activeProperties} active</p>
            </div>
          </div>
        </Card>

        <Card className="p-3 sm:p-4 hover:shadow-md transition-shadow h-[120px]">
          <div className="flex items-center gap-2 sm:gap-3 h-full">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex-shrink-0">
              <Users className="w-4 h-4 text-blue-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide line-clamp-1">Tenants</p>
              <p className="text-lg sm:text-xl font-bold">{mockData.overview.totalTenants}</p>
              <p className="text-xs text-green-600 line-clamp-1">+1 this month</p>
            </div>
          </div>
        </Card>

        <Card className="p-3 sm:p-4 hover:shadow-md transition-shadow h-[120px]">
          <div className="flex items-center gap-2 sm:gap-3 h-full">
            <div className="p-2 bg-green-100 dark:bg-green-900/40 rounded-lg flex-shrink-0">
              <DollarSign className="w-4 h-4 text-green-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide line-clamp-1">Revenue</p>
              <p className="text-lg sm:text-xl font-bold">${(mockData.overview.monthlyRevenue / 1000).toFixed(1)}k</p>
              <p className="text-xs text-green-600 line-clamp-1">+8% this month</p>
            </div>
          </div>
        </Card>

        <Card className="p-3 sm:p-4 hover:shadow-md transition-shadow h-[120px]">
          <div className="flex items-center gap-2 sm:gap-3 h-full">
            <div className="p-2 bg-orange-100 dark:bg-orange-900/40 rounded-lg flex-shrink-0">
              <Percent className="w-4 h-4 text-orange-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide line-clamp-1">Occupancy</p>
              <p className="text-lg sm:text-xl font-bold">{mockData.overview.occupancyRate}%</p>
              <p className="text-xs text-green-600 line-clamp-1">Above avg</p>
            </div>
          </div>
        </Card>

        <Card className="p-3 sm:p-4 hover:shadow-md transition-shadow h-[120px]">
          <div className="flex items-center gap-2 sm:gap-3 h-full">
            <div className="p-2 bg-indigo-100 dark:bg-indigo-900/40 rounded-lg flex-shrink-0">
              <Eye className="w-4 h-4 text-indigo-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide line-clamp-1">Inquiries</p>
              <p className="text-lg sm:text-xl font-bold">{mockData.overview.totalInquiries}</p>
              <p className="text-xs text-blue-600 line-clamp-1">This month</p>
            </div>
          </div>
        </Card>

        <Card className="p-3 sm:p-4 hover:shadow-md transition-shadow h-[120px]">
          <div className="flex items-center gap-2 sm:gap-3 h-full">
            <div className="p-2 bg-red-100 dark:bg-red-900/40 rounded-lg flex-shrink-0">
              <Wrench className="w-4 h-4 text-red-600" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide line-clamp-1">Maintenance</p>
              <p className="text-lg sm:text-xl font-bold">{mockData.overview.pendingMaintenance}</p>
              <p className="text-xs text-red-600 line-clamp-1">Pending</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-4">
            <CardTitle className="text-base sm:text-lg">Activity Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-full">
                    <Eye className="w-3 h-3 text-blue-600" />
                  </div>
                  <div className="w-px h-8 bg-gray-200 dark:bg-gray-700 mt-2"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium line-clamp-1">New inquiry received</p>
                  <p className="text-xs text-gray-600 line-clamp-1">SOMA Apartment - Alex Rodriguez</p>
                  <p className="text-xs text-gray-400 mt-1">1 hour ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="p-2 bg-green-100 dark:bg-green-900/40 rounded-full">
                    <CheckCircle className="w-3 h-3 text-green-600" />
                  </div>
                  <div className="w-px h-8 bg-gray-200 dark:bg-gray-700 mt-2"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium line-clamp-1">Rent payment received</p>
                  <p className="text-xs text-gray-600 line-clamp-1">Sarah Johnson - $2,400</p>
                  <p className="text-xs text-gray-400 mt-1">2 days ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/40 rounded-full">
                    <Calendar className="w-3 h-3 text-purple-600" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium line-clamp-1">Maintenance scheduled</p>
                  <p className="text-xs text-gray-600 line-clamp-1">HVAC inspection - Unit 2B</p>
                  <p className="text-xs text-gray-400 mt-1">3 days ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-base sm:text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3">
              <Button
                variant="outline"
                className="h-12 justify-start gap-3 hover:bg-purple-50 hover:border-purple-200 transition-all duration-200 bg-transparent min-h-[44px]"
              >
                <div className="p-1.5 bg-purple-100 dark:bg-purple-900/40 rounded flex-shrink-0">
                  <Plus className="w-4 h-4 text-purple-600" />
                </div>
                <span className="font-medium">Add Property</span>
              </Button>

              <InviteTenantDialog
                propertyId="demo-property"
                propertyTitle="Demo Property"
                trigger={
                  <Button
                    variant="outline"
                    className="h-12 justify-start gap-3 hover:bg-blue-50 hover:border-blue-200 transition-all duration-200 bg-transparent min-h-[44px]"
                  >
                    <div className="p-1.5 bg-blue-100 dark:bg-blue-900/40 rounded flex-shrink-0">
                      <UserPlus className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="font-medium">Invite Tenant</span>
                  </Button>
                }
              />

              <Button
                variant="outline"
                className="h-12 justify-start gap-3 hover:bg-green-50 hover:border-green-200 transition-all duration-200 bg-transparent min-h-[44px]"
              >
                <div className="p-1.5 bg-green-100 dark:bg-green-900/40 rounded flex-shrink-0">
                  <Megaphone className="w-4 h-4 text-green-600" />
                </div>
                <span className="font-medium">Send Broadcast</span>
              </Button>

              <Button
                variant="outline"
                className="h-12 justify-start gap-3 hover:bg-orange-50 hover:border-orange-200 transition-all duration-200 bg-transparent min-h-[44px]"
              >
                <div className="p-1.5 bg-orange-100 dark:bg-orange-900/40 rounded flex-shrink-0">
                  <Bell className="w-4 h-4 text-orange-600" />
                </div>
                <span className="font-medium">Create Reminder</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderProperties = () => (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">Properties</h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Manage your property listings</p>
        </div>
        <Button className="min-h-[44px]">
          <Plus className="w-4 h-4 mr-2" />
          Add Property
        </Button>
      </div>

      {role === "owner" && (
        <div className="space-y-4">
          <h3 className="text-base sm:text-lg font-semibold">Property Management</h3>
          {mockData.properties.map((property) => (
            <Card key={property.id} className="p-4 sm:p-6">
              <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-base sm:text-lg mb-2 line-clamp-2">{property.title}</h4>
                  <p className="text-gray-600 mb-4 line-clamp-1">{property.location}</p>
                  <div className="flex items-center gap-3 sm:gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Bed className="w-4 h-4 flex-shrink-0" />
                      {property.bedrooms} bed
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath className="w-4 h-4 flex-shrink-0" />
                      {property.bathrooms} bath
                    </span>
                    <span className="flex items-center gap-1">
                      <Square className="w-4 h-4 flex-shrink-0" />
                      {property.sqft} sqft
                    </span>
                  </div>
                </div>
                <div className="w-full lg:w-80">
                  <InviteManagerDialog
                    propertyId={property.id}
                    currentManagerId="manager-1" // Demo: some properties have managers
                  />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {role !== "owner" && (
        <>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search properties..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 min-h-[44px]"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-48 min-h-[44px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Properties</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="occupied">Occupied</SelectItem>
                <SelectItem value="vacant">Vacant</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6">
            {mockData.properties.map((property) => (
              <Card
                key={property.id}
                className="overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer h-[400px] flex flex-col"
                onClick={() => router.push(`/my-properties/${property.id}`)}
              >
                <div className="relative h-48 flex-shrink-0">
                  <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 h-full">
                    <img
                      src={property.image || "/placeholder.svg"}
                      alt={property.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge className={property.status === "active" ? "bg-green-500" : "bg-gray-500"}>
                      {property.status}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={
                        property.occupancy === "occupied" ? "bg-blue-50 text-blue-700" : "bg-orange-50 text-orange-700"
                      }
                    >
                      {property.occupancy}
                    </Badge>
                  </div>
                </div>

                <div className="p-3 sm:p-4 space-y-3 flex-1 flex flex-col">
                  <div>
                    <h3 className="font-semibold text-base sm:text-lg line-clamp-2">{property.title}</h3>
                    <p className="text-sm text-gray-600 flex items-center gap-1 line-clamp-1">
                      <MapPin className="w-3 h-3 flex-shrink-0" />
                      {property.location}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className="flex items-center gap-1">
                        <Bed className="w-3 h-3 flex-shrink-0" />
                        {property.bedrooms}
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath className="w-3 h-3 flex-shrink-0" />
                        {property.bathrooms}
                      </span>
                      <span className="flex items-center gap-1">
                        <Square className="w-3 h-3 flex-shrink-0" />
                        {property.sqft}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-base sm:text-lg font-bold text-green-600">${property.price}/mo</div>
                    <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  </div>

                  {property.tenant && (
                    <div className="flex items-center gap-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                      <Users className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      <span className="text-sm font-medium line-clamp-1">{property.tenant}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t mt-auto">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3 flex-shrink-0" />
                      {property.views} views
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageSquare className="w-3 h-3 flex-shrink-0" />
                      {property.inquiries} inquiries
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )

  const renderTenants = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">Tenant Management</h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">Manage your tenants and leases</p>
        </div>
      </div>
      <Tabs defaultValue="active" className="space-y-4">
        <div className="sticky top-0 z-10 bg-white dark:bg-gray-900 pb-4">
          <TabsList className="grid w-full grid-cols-3 h-12">
            <TabsTrigger value="active" className="text-sm">
              Active
            </TabsTrigger>
            <TabsTrigger value="pending" className="text-sm">
              Pending
            </TabsTrigger>
            <TabsTrigger value="ended" className="text-sm">
              Ended
            </TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="active" className="space-y-4">
          {mockData.tenants.active.map((tenant) => (
            <Card key={tenant.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                    <Avatar className="h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0">
                      <AvatarImage src={tenant.avatar || "/placeholder.svg"} />
                      <AvatarFallback>
                        {tenant.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-sm sm:text-base line-clamp-1">{tenant.name}</h3>
                      <p className="text-sm text-gray-600 line-clamp-1">
                        {tenant.property} - {tenant.unit}
                      </p>
                      <p className="text-sm text-green-600 font-medium">${tenant.rentAmount}/mo</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Button
                      size="sm"
                      variant="outline"
                      className="hover:bg-blue-50 bg-transparent min-h-[44px] flex-1 sm:flex-none"
                    >
                      <Phone className="w-4 h-4 mr-1" />
                      <span className="hidden sm:inline">Call</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="hover:bg-purple-50 bg-transparent min-h-[44px] flex-1 sm:flex-none"
                    >
                      <Mail className="w-4 h-4 mr-1" />
                      <span className="hidden sm:inline">Message</span>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return renderOverview()
      case "properties":
        return renderProperties()
      case "tenants":
        return renderTenants()
      default:
        return (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">Coming Soon</h3>
              <p className="text-gray-600">This section is under development</p>
            </div>
          </div>
        )
    }
  }

  return (
    <WithRoleHint requiredRoles={["manager", "owner"]}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <section className="sticky top-[calc(var(--app-header-h))] z-40 bg-background/80 backdrop-blur border-b">
            <div className="px-4 sm:px-6 py-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold">My Properties</h1>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Professional property management</p>
                </div>
                <Button className="bg-purple-600 hover:bg-purple-700 min-h-[44px] hover-stable">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Property
                </Button>
              </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <div className="px-4 sm:px-6">
                <div className="overflow-x-auto">
                  <TabsList className="grid grid-cols-9 h-12 bg-gray-100 dark:bg-gray-700 min-w-[800px] sm:min-w-0">
                    <TabsTrigger value="overview" className="text-xs sm:text-sm min-h-[44px] hover-stable">
                      <BarChart3 className="w-4 h-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Overview</span>
                    </TabsTrigger>
                    <TabsTrigger value="properties" className="text-xs sm:text-sm min-h-[44px] hover-stable">
                      <Building2 className="w-4 h-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Properties</span>
                    </TabsTrigger>
                    <TabsTrigger value="tenants" className="text-xs sm:text-sm min-h-[44px] hover-stable">
                      <Users className="w-4 h-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Tenants</span>
                    </TabsTrigger>
                    <TabsTrigger value="house-groups" className="text-xs sm:text-sm min-h-[44px] hover-stable">
                      <MessageCircle className="w-4 h-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Groups</span>
                    </TabsTrigger>
                    <TabsTrigger value="reminders" className="text-xs sm:text-sm min-h-[44px] hover-stable">
                      <Bell className="w-4 h-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Reminders</span>
                    </TabsTrigger>
                    <TabsTrigger value="broadcasts" className="text-xs sm:text-sm min-h-[44px] hover-stable">
                      <Megaphone className="w-4 h-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Broadcasts</span>
                    </TabsTrigger>
                    <TabsTrigger value="maintenance" className="text-xs sm:text-sm min-h-[44px] hover-stable">
                      <Wrench className="w-4 h-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Maintenance</span>
                    </TabsTrigger>
                    <TabsTrigger value="leads" className="text-xs sm:text-sm min-h-[44px] hover-stable">
                      <Target className="w-4 h-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Leads</span>
                    </TabsTrigger>
                    <TabsTrigger value="settings" className="text-xs sm:text-sm min-h-[44px] hover-stable">
                      <Settings className="w-4 h-4 mr-1 sm:mr-2" />
                      <span className="hidden sm:inline">Settings</span>
                    </TabsTrigger>
                  </TabsList>
                </div>
              </div>
            </Tabs>
          </section>

          <div className="h-[calc(100vh-200px)] overflow-y-auto scroll-ios">
            <div className="p-4 sm:p-6 pb-safe">{renderContent()}</div>
          </div>
        </div>
      </div>
    </WithRoleHint>
  )
}
