"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Plus } from "lucide-react"
import { demoStore, type DemoReminderTemplate } from "@/lib/demo-store"
import { useDemoStore } from "@/hooks/use-demo-store"
import { toast } from "sonner"

interface ReminderTemplatesProps {
  propertyId: string
  onReminderCreated?: () => void
}

export function ReminderTemplates({ propertyId, onReminderCreated }: ReminderTemplatesProps) {
  const { store, refreshStore } = useDemoStore()
  const [isCreating, setIsCreating] = useState<string | null>(null)

  const templates = demoStore.getReminderTemplates()
  const property = store.properties.find((p) => p.id === propertyId)

  const handleQuickCreate = async (template: DemoReminderTemplate) => {
    if (!property) return

    setIsCreating(template.id)

    try {
      const dueDate = new Date()
      dueDate.setDate(dueDate.getDate() + template.defaultDaysFromNow)

      const reminderId = demoStore.createReminder({
        propertyId,
        title: template.title,
        description: template.description,
        dueDate: dueDate.toISOString().split("T")[0],
        scheduledDate: new Date().toISOString().split("T")[0],
        type: template.type,
        status: "scheduled",
        createdBy: store.currentUserId,
        templateId: template.id,
        recipients: property.tenantIds,
      })

      refreshStore()
      toast.success(`${template.name} reminder created successfully`)
      onReminderCreated?.()
    } catch (error) {
      toast.error("Failed to create reminder")
    } finally {
      setIsCreating(null)
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "rent":
        return "bg-green-100 text-green-700"
      case "inspection":
        return "bg-blue-100 text-blue-700"
      case "maintenance":
        return "bg-orange-100 text-orange-700"
      case "meeting":
        return "bg-purple-100 text-purple-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Quick Templates</h3>
        <Badge variant="outline" className="text-xs">
          {templates.length} templates
        </Badge>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {templates.map((template) => (
          <Card key={template.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-sm font-medium">{template.name}</CardTitle>
                  <Badge className={`text-xs ${getTypeColor(template.type)}`}>{template.type}</Badge>
                </div>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Calendar className="w-3 h-3 mr-1" />
                  {template.defaultDaysFromNow}d
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{template.description}</p>
              <Button
                size="sm"
                className="w-full h-9"
                onClick={() => handleQuickCreate(template)}
                disabled={isCreating === template.id}
              >
                {isCreating === template.id ? (
                  <>
                    <div className="w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin mr-2" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Plus className="w-3 h-3 mr-2" />
                    Quick Create
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
