"use client"

import { useState } from "react"
import { Search, Filter, Phone, Mail, Calendar, CheckCircle, Clock, AlertCircle, MessageSquare } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface Lead {
  id: string
  name: string
  email: string
  phone: string
  property: string
  status: "new" | "contacted" | "scheduled" | "converted"
  source: "marketplace" | "referral" | "website"
  message: string
  createdAt: string
  lastContact?: string
  avatar?: string
}

const mockLeads: Lead[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "+1 (555) 123-4567",
    property: "Modern 2BR in Mission District",
    status: "new",
    source: "marketplace",
    message: "Hi, I'm interested in viewing this property. When would be a good time?",
    createdAt: "2024-01-15T10:30:00Z",
    avatar: "/placeholder.svg?height=40&width=40",
  },
  {
    id: "2",
    name: "David Kim",
    email: "david.kim@email.com",
    phone: "+1 (555) 987-6543",
    property: "Luxury Studio in SOMA",
    status: "contacted",
    source: "website",
    message: "Looking for a studio apartment with good transit access.",
    createdAt: "2024-01-14T14:20:00Z",
    lastContact: "2024-01-14T16:45:00Z",
  },
  {
    id: "3",
    name: "Emily Chen",
    email: "emily.chen@email.com",
    phone: "+1 (555) 456-7890",
    property: "Cozy Studio in Castro",
    status: "scheduled",
    source: "referral",
    message: "Would like to schedule a viewing for this weekend.",
    createdAt: "2024-01-13T09:15:00Z",
    lastContact: "2024-01-13T11:30:00Z",
  },
]

const statusConfig = {
  new: { color: "bg-red-500", label: "New", icon: AlertCircle },
  contacted: { color: "bg-yellow-500", label: "Contacted", icon: Clock },
  scheduled: { color: "bg-blue-500", label: "Scheduled", icon: Calendar },
  converted: { color: "bg-green-500", label: "Converted", icon: CheckCircle },
}

export default function AgentLeadsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)

  const filteredLeads = mockLeads.filter((lead) => {
    const matchesSearch =
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.property.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = selectedStatus === "all" || lead.status === selectedStatus
    return matchesSearch && matchesStatus
  })

  const getStatusCounts = () => {
    return {
      all: mockLeads.length,
      new: mockLeads.filter((l) => l.status === "new").length,
      contacted: mockLeads.filter((l) => l.status === "contacted").length,
      scheduled: mockLeads.filter((l) => l.status === "scheduled").length,
      converted: mockLeads.filter((l) => l.status === "converted").length,
    }
  }

  const statusCounts = getStatusCounts()

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Leads Management</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your property inquiries and client pipeline</p>
        </div>
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
          <Button className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700">
            Export Leads
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(statusCounts).map(([status, count]) => (
          <Card
            key={status}
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setSelectedStatus(status)}
          >
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-600">{count}</div>
              <div className="text-sm text-gray-600 capitalize">{status === "all" ? "Total" : status}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search leads by name or property..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="flex items-center bg-transparent">
          <Filter className="mr-2 h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Leads Pipeline */}
      <Tabs value={selectedStatus} onValueChange={setSelectedStatus} className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">All ({statusCounts.all})</TabsTrigger>
          <TabsTrigger value="new">New ({statusCounts.new})</TabsTrigger>
          <TabsTrigger value="contacted">Contacted ({statusCounts.contacted})</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled ({statusCounts.scheduled})</TabsTrigger>
          <TabsTrigger value="converted">Converted ({statusCounts.converted})</TabsTrigger>
        </TabsList>

        <TabsContent value={selectedStatus} className="space-y-4">
          <div className="grid gap-4">
            {filteredLeads.map((lead) => {
              const StatusIcon = statusConfig[lead.status].icon
              return (
                <Card
                  key={lead.id}
                  className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setSelectedLead(lead)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={lead.avatar || "/placeholder.svg"} alt={lead.name} />
                          <AvatarFallback>
                            {lead.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold text-lg">{lead.name}</h3>
                            <Badge variant="outline" className={`${statusConfig[lead.status].color} text-white`}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {statusConfig[lead.status].label}
                            </Badge>
                            <Badge variant="secondary">{lead.source}</Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{lead.property}</p>
                          <p className="text-sm text-gray-500 line-clamp-2">{lead.message}</p>
                          <div className="flex items-center space-x-4 mt-3 text-xs text-gray-500">
                            <span>Created: {new Date(lead.createdAt).toLocaleDateString()}</span>
                            {lead.lastContact && (
                              <span>Last contact: {new Date(lead.lastContact).toLocaleDateString()}</span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Button size="sm" variant="outline" className="flex items-center bg-transparent">
                          <Phone className="w-4 h-4 mr-1" />
                          Call
                        </Button>
                        <Button size="sm" variant="outline" className="flex items-center bg-transparent">
                          <Mail className="w-4 h-4 mr-1" />
                          Email
                        </Button>
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
                        >
                          <MessageSquare className="w-4 h-4 mr-1" />
                          Quick Reply
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
