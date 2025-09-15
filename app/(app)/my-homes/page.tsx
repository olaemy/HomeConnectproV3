"use client"

import { useState } from "react"
import { WithRoleHint } from "@/components/with-role-hint"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/tabs"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DollarSign,
  Calendar,
  MessageSquare,
  Wrench,
  FileText,
  CreditCard,
  Bell,
  Camera,
  Send,
  Download,
  AlertCircle,
  CheckCircle,
  Clock,
  Users,
  MapPin,
  Home,
  Plus,
} from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import { useDemoStore } from "@/hooks/use-demo-store"

export default function MyHomesPage() {
  const { user } = useAuth()
  const { getUserHomes } = useDemoStore()

  // Get user's homes from demo store
  const userHomes = getUserHomes(user?.id || "current-user")

  const [selectedHome, setSelectedHome] = useState(userHomes[0])
  const [activeTab, setActiveTab] = useState("dashboard")
  const [maintenanceForm, setMaintenanceForm] = useState({
    title: "",
    description: "",
    priority: "medium",
  })

  if (userHomes.length === 0) {
    return (
      <WithRoleHint requiredRoles={["tenant"]}>
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 pb-safe">
          {/* Header */}
          <section className="sticky top-[calc(var(--app-header-h))] z-40 bg-background/80 backdrop-blur border-b">
            <div className="max-w-7xl mx-auto px-4 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    My Homes
                  </h1>
                  <p className="text-muted-foreground">Manage your rental properties</p>
                </div>
                <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover-stable">
                  <Bell className="h-4 w-4 mr-2" />
                  Notifications
                </Button>
              </div>
            </div>
          </section>

          {/* Empty State */}
          <div className="container mx-auto px-4 py-12">
            <div className="max-w-md mx-auto text-center space-y-6">
              <div className="mx-auto w-24 h-24 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                <Home className="h-12 w-12 text-purple-500" />
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-semibold text-foreground">Welcome to My Homes</h2>
                <p className="text-muted-foreground text-sm">
                  You don't have any homes yet. Accept an invite from a property manager to get started.
                </p>
              </div>

              <Card className="text-left">
                <CardContent className="p-4 space-y-3">
                  <h3 className="font-medium text-sm">How to add a home:</h3>
                  <div className="space-y-2 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 bg-purple-500 rounded-full flex-shrink-0" />
                      <span>Receive an invite link from your property manager</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 bg-purple-500 rounded-full flex-shrink-0" />
                      <span>Click the invite link to accept</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-1.5 bg-purple-500 rounded-full flex-shrink-0" />
                      <span>Your home will appear here automatically</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-3">
                <Button
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 h-12"
                  onClick={() => (window.location.href = "/discover")}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Browse Available Properties
                </Button>

                <p className="text-xs text-muted-foreground">Or contact your property manager for an invite link</p>
              </div>
            </div>
          </div>
        </div>
      </WithRoleHint>
    )
  }

  // Calculate rent progress for current month
  const rentProgress = selectedHome?.rentStatus === "paid" ? 100 : 0

  return (
    <WithRoleHint requiredRoles={["tenant"]}>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 pb-safe">
        {/* Header */}
        <section className="sticky top-[calc(var(--app-header-h))] z-40 bg-background/80 backdrop-blur border-b">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  My Homes
                </h1>
                <p className="text-muted-foreground">Manage your rental properties</p>
              </div>
              <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover-stable">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Home Selector */}
          <div className="mb-6">
            <div className="flex gap-4 overflow-x-auto pb-2">
              {userHomes.map((home) => (
                <Card
                  key={home.id}
                  className={`min-w-[300px] cursor-pointer transition-all duration-200 hover:shadow-lg ${
                    selectedHome?.id === home.id
                      ? "ring-2 ring-purple-500 bg-gradient-to-r from-purple-50 to-pink-50"
                      : "hover:shadow-md"
                  }`}
                  onClick={() => setSelectedHome(home)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-sm">{home.address}</h3>
                        <p className="text-xs text-muted-foreground flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {home.city}
                        </p>
                      </div>
                      <Badge variant={home.rentStatus === "paid" ? "default" : "destructive"} className="text-xs">
                        {home.rentStatus === "paid" ? "Paid" : "Due"}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium">${home.rentAmount}/month</span>
                      <span className="text-muted-foreground">Due: {new Date(home.rentDue).toLocaleDateString()}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Main Content */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <section className="sticky top-[calc(var(--app-header-h)+80px)] z-30 bg-background/80 backdrop-blur border-b">
              <div className="px-4 pb-4">
                <TabsList className="grid w-full grid-cols-6 lg:w-auto lg:grid-cols-6">
                  <TabsTrigger value="dashboard" className="text-xs hover-stable">
                    Dashboard
                  </TabsTrigger>
                  <TabsTrigger value="house-group" className="text-xs hover-stable">
                    House Group
                  </TabsTrigger>
                  <TabsTrigger value="maintenance" className="text-xs hover-stable">
                    Maintenance
                  </TabsTrigger>
                  <TabsTrigger value="documents" className="text-xs hover-stable">
                    Documents
                  </TabsTrigger>
                  <TabsTrigger value="payments" className="text-xs hover-stable">
                    Payments
                  </TabsTrigger>
                  <TabsTrigger value="reminders" className="text-xs hover-stable">
                    Reminders
                  </TabsTrigger>
                </TabsList>
              </div>
            </section>

            {/* Dashboard Tab */}
            <TabsContent value="dashboard" className="space-y-6">
              {/* Quick Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-purple-100 text-sm">Current Rent</p>
                        <p className="text-2xl font-bold">${selectedHome.rentAmount}</p>
                      </div>
                      <DollarSign className="h-8 w-8 text-purple-200" />
                    </div>
                    <div className="mt-2">
                      <Progress value={rentProgress} className="bg-purple-400" />
                      <p className="text-xs text-purple-100 mt-1">
                        {selectedHome.rentStatus === "paid" ? "Paid for this month" : "Payment due"}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-muted-foreground text-sm">Next Due</p>
                        <p className="text-xl font-semibold">{new Date(selectedHome.rentDue).toLocaleDateString()}</p>
                      </div>
                      <Calendar className="h-8 w-8 text-purple-500" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      {Math.ceil(
                        (new Date(selectedHome.rentDue).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
                      )}{" "}
                      days remaining
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-muted-foreground text-sm">Maintenance</p>
                        <p className="text-xl font-semibold">{selectedHome.maintenanceRequests}</p>
                      </div>
                      <Wrench className="h-8 w-8 text-purple-500" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Active requests</p>
                  </CardContent>
                </Card>
              </div>

              {/* Manager Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Property Manager</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={selectedHome.manager.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {selectedHome.manager.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{selectedHome.manager.name}</h3>
                          {selectedHome.manager.isAgent && (
                            <Badge variant="secondary" className="text-xs">
                              Verified Agent
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{selectedHome.manager.email}</p>
                        <p className="text-sm text-muted-foreground">{selectedHome.manager.phone}</p>
                      </div>
                    </div>
                    <Button className="bg-gradient-to-r from-purple-600 to-pink-600">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Message
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Button
                  variant="outline"
                  className="h-20 flex-col space-y-2 hover:bg-purple-50 bg-transparent"
                  onClick={() => setActiveTab("payments")}
                >
                  <CreditCard className="h-6 w-6 text-purple-500" />
                  <span className="text-xs">Pay Rent</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col space-y-2 hover:bg-purple-50 bg-transparent"
                  onClick={() => setActiveTab("maintenance")}
                >
                  <Wrench className="h-6 w-6 text-purple-500" />
                  <span className="text-xs">Report Issue</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col space-y-2 hover:bg-purple-50 bg-transparent"
                  onClick={() => setActiveTab("house-group")}
                >
                  <Users className="h-6 w-6 text-purple-500" />
                  <span className="text-xs">House Group</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col space-y-2 hover:bg-purple-50 bg-transparent"
                  onClick={() => setActiveTab("documents")}
                >
                  <FileText className="h-6 w-6 text-purple-500" />
                  <span className="text-xs">Documents</span>
                </Button>
              </div>
            </TabsContent>

            {/* House Group Tab */}
            <TabsContent value="house-group" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-purple-500" />
                      {selectedHome.houseGroup.name}
                    </CardTitle>
                    <Badge variant="secondary">{selectedHome.houseGroup.tenantCount} members</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Group Chat Messages */}
                  <div className="bg-gray-50 rounded-lg p-4 h-64 overflow-y-auto">
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="/placeholder.svg?height=32&width=32" />
                          <AvatarFallback>MG</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm">Manager</span>
                            <span className="text-xs text-muted-foreground">2 hours ago</span>
                          </div>
                          <p className="text-sm bg-white p-2 rounded-lg mt-1">
                            Reminder: Building maintenance will be conducted tomorrow from 9 AM to 12 PM. Please ensure
                            access to common areas.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src="/placeholder.svg?height=32&width=32" />
                          <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm">John (2A)</span>
                            <span className="text-xs text-muted-foreground">1 hour ago</span>
                          </div>
                          <p className="text-sm bg-white p-2 rounded-lg mt-1">
                            Thanks for the heads up! Will make sure to be available.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="Type a message..."
                      className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* House Rules */}
                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-2">House Rules</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Quiet hours: 10 PM - 8 AM</li>
                      <li>• No smoking in common areas</li>
                      <li>• Clean up after yourself in shared spaces</li>
                      <li>• Guests must be registered with management</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Maintenance Tab */}
            <TabsContent value="maintenance" className="space-y-6">
              {/* Submit New Request */}
              <Card>
                <CardHeader>
                  <CardTitle>Report Maintenance Issue</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Issue Title</label>
                    <input
                      type="text"
                      placeholder="Brief description of the issue"
                      className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      value={maintenanceForm.title}
                      onChange={(e) => setMaintenanceForm({ ...maintenanceForm, title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Description</label>
                    <textarea
                      placeholder="Detailed description of the issue"
                      rows={3}
                      className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      value={maintenanceForm.description}
                      onChange={(e) => setMaintenanceForm({ ...maintenanceForm, description: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Priority</label>
                    <select
                      className="w-full mt-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      value={maintenanceForm.priority}
                      onChange={(e) => setMaintenanceForm({ ...maintenanceForm, priority: e.target.value })}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="emergency">Emergency</option>
                    </select>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" className="flex-1 bg-transparent">
                      <Camera className="h-4 w-4 mr-2" />
                      Add Photos
                    </Button>
                    <Button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600">Submit Request</Button>
                  </div>
                </CardContent>
              </Card>

              {/* Existing Requests */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Your Requests</h3>
                {userHomes
                  .filter((home) => home.id === selectedHome.id)
                  .flatMap((home) => home.maintenanceRequests)
                  .map((request) => (
                    <Card key={request.id}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-medium">{request.title}</h4>
                            <p className="text-sm text-muted-foreground">{request.description}</p>
                          </div>
                          <Badge
                            variant={
                              request.status === "completed"
                                ? "default"
                                : request.status === "in-progress"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {request.status === "in-progress" ? (
                              <>
                                <Clock className="h-3 w-3 mr-1" /> In Progress
                              </>
                            ) : request.status === "completed" ? (
                              <>
                                <CheckCircle className="h-3 w-3 mr-1" /> Completed
                              </>
                            ) : (
                              <>
                                <AlertCircle className="h-3 w-3 mr-1" /> Pending
                              </>
                            )}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>Submitted: {new Date(request.dateSubmitted).toLocaleDateString()}</span>
                          <Badge
                            variant="outline"
                            className={
                              request.priority === "high"
                                ? "border-red-200 text-red-600"
                                : request.priority === "medium"
                                  ? "border-yellow-200 text-yellow-600"
                                  : "border-green-200 text-green-600"
                            }
                          >
                            {request.priority} priority
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>

            {/* Documents Tab */}
            <TabsContent value="documents" className="space-y-6">
              <div className="grid gap-4">
                {userHomes
                  .filter((home) => home.id === selectedHome.id)
                  .flatMap((home) => home.documents)
                  .map((document) => (
                    <Card key={document.id}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <FileText className="h-8 w-8 text-purple-500" />
                            <div>
                              <h4 className="font-medium">{document.name}</h4>
                              <p className="text-sm text-muted-foreground">
                                {document.type} • {document.size} •{" "}
                                {new Date(document.dateUploaded).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>

            {/* Payments Tab */}
            <TabsContent value="payments" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Rent Payment</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Current Month</span>
                      <Badge variant={selectedHome.rentStatus === "paid" ? "default" : "destructive"}>
                        {selectedHome.rentStatus === "paid" ? "Paid" : "Due"}
                      </Badge>
                    </div>
                    <p className="text-2xl font-bold">${selectedHome.rentAmount}</p>
                    <p className="text-sm text-muted-foreground">
                      Due: {new Date(selectedHome.rentDue).toLocaleDateString()}
                    </p>
                  </div>

                  {selectedHome.rentStatus !== "paid" && (
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
                      <CreditCard className="h-4 w-4 mr-2" />
                      Pay Rent Now
                    </Button>
                  )}

                  <div className="border-t pt-4">
                    <h4 className="font-medium mb-2">Payment History</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>December 2024</span>
                        <span className="text-green-600">Paid - $2,800</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>November 2024</span>
                        <span className="text-green-600">Paid - $2,800</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>October 2024</span>
                        <span className="text-green-600">Paid - $2,800</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Reminders Tab */}
            <TabsContent value="reminders" className="space-y-6">
              <div className="grid gap-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="h-2 w-2 bg-red-500 rounded-full"></div>
                      <div className="flex-1">
                        <h4 className="font-medium">Rent Due Tomorrow</h4>
                        <p className="text-sm text-muted-foreground">January rent payment of $2,800 is due</p>
                      </div>
                      <span className="text-xs text-muted-foreground">1 day</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
                      <div className="flex-1">
                        <h4 className="font-medium">Building Maintenance</h4>
                        <p className="text-sm text-muted-foreground">Scheduled maintenance in common areas</p>
                      </div>
                      <span className="text-xs text-muted-foreground">3 days</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </WithRoleHint>
  )
}
