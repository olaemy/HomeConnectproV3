"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, RotateCcw, Eye, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { demoStore, type DemoReminder } from "@/lib/demo-store"
import { useDemoStore } from "@/hooks/use-demo-store"
import { toast } from "sonner"

interface ReminderListProps {
  reminders: DemoReminder[]
  showPropertyName?: boolean
  readOnly?: boolean
}

export function ReminderList({ reminders, showPropertyName = false, readOnly = false }: ReminderListProps) {
  const { store, refreshStore } = useDemoStore()
  const [resendingId, setResendingId] = useState<string | null>(null)

  const handleResend = async (reminderId: string) => {
    setResendingId(reminderId)

    try {
      const success = demoStore.resendReminder(reminderId)
      if (success) {
        refreshStore()
        toast.success("Reminder resent successfully")
      } else {
        toast.error("Failed to resend reminder")
      }
    } catch (error) {
      toast.error("Failed to resend reminder")
    } finally {
      setResendingId(null)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-700"
      case "sent":
        return "bg-yellow-100 text-yellow-700"
      case "delivered":
        return "bg-green-100 text-green-700"
      case "completed":
        return "bg-gray-100 text-gray-700"
      case "overdue":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "rent":
        return "bg-green-50 text-green-600 border-green-200"
      case "inspection":
        return "bg-blue-50 text-blue-600 border-blue-200"
      case "maintenance":
        return "bg-orange-50 text-orange-600 border-orange-200"
      case "meeting":
        return "bg-purple-50 text-purple-600 border-purple-200"
      default:
        return "bg-gray-50 text-gray-600 border-gray-200"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  if (reminders.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-8 text-center">
          <Calendar className="w-12 h-12 text-muted-foreground mb-4" />
          <h3 className="font-medium text-muted-foreground mb-2">No reminders yet</h3>
          <p className="text-sm text-muted-foreground">
            {readOnly ? "No reminders have been sent to you." : "Create your first reminder using the templates above."}
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {reminders.map((reminder) => {
        const property = store.properties.find((p) => p.id === reminder.propertyId)
        const latestHistory = reminder.history[reminder.history.length - 1]

        return (
          <Card key={reminder.id} className="hover:shadow-sm transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <CardTitle className="text-sm font-medium">{reminder.title}</CardTitle>
                    <Badge className={`text-xs ${getStatusColor(reminder.status)}`}>{reminder.status}</Badge>
                    <Badge variant="outline" className={`text-xs ${getTypeColor(reminder.type)}`}>
                      {reminder.type}
                    </Badge>
                  </div>
                  {showPropertyName && property && <p className="text-xs text-muted-foreground">{property.title}</p>}
                </div>
                {!readOnly && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => handleResend(reminder.id)}>
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Resend
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Eye className="w-4 h-4 mr-2" />
                        View History
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground mb-3">{reminder.description}</p>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  Due: {formatDate(reminder.dueDate)}
                </div>
                {latestHistory && (
                  <div className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {latestHistory.action}: {formatDate(latestHistory.timestamp)}
                  </div>
                )}
              </div>
              {!readOnly && reminder.status === "sent" && (
                <div className="mt-3 pt-3 border-t">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 bg-transparent"
                    onClick={() => handleResend(reminder.id)}
                    disabled={resendingId === reminder.id}
                  >
                    {resendingId === reminder.id ? (
                      <>
                        <div className="w-3 h-3 border border-gray-400 border-t-gray-600 rounded-full animate-spin mr-2" />
                        Resending...
                      </>
                    ) : (
                      <>
                        <RotateCcw className="w-3 h-3 mr-2" />
                        Resend
                      </>
                    )}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
