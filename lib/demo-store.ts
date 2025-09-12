"use client"

export type DemoUser = {
  id: string
  name: string
  email: string
  avatar: string
  role: "tenant" | "manager" | "owner" | "agent"
  phone?: string
  verificationLevel: "unverified" | "basic" | "verified" | "premium"
  trustScore: number
}

export type DemoProperty = {
  id: string
  title: string
  address: string
  rent: number
  bedrooms: number
  bathrooms: number
  sqft: number
  images: string[]
  managerId: string
  ownerId: string
  tenantIds: string[]
  amenities: string[]
  availableDate: string
  status: "available" | "occupied" | "maintenance"
}

export type DemoReminderHistory = {
  id: string
  action: "sent" | "delivered" | "resent" | "scheduled"
  timestamp: string
  status: "sent" | "delivered" | "failed"
  notes?: string
}

export type DemoReminderTemplate = {
  id: string
  name: string
  title: string
  description: string
  type: "rent" | "maintenance" | "inspection" | "meeting" | "custom"
  defaultDaysFromNow: number
}

export type DemoReminder = {
  id: string
  propertyId: string
  title: string
  description: string
  dueDate: string
  scheduledDate?: string
  type: "rent" | "maintenance" | "inspection" | "meeting" | "custom"
  status: "scheduled" | "sent" | "delivered" | "completed" | "overdue"
  createdBy: string
  createdDate: string
  templateId?: string
  history: DemoReminderHistory[]
  recipients: string[] // tenant IDs who should receive this reminder
}

export type DemoBroadcast = {
  id: string
  propertyId: string
  title: string
  message: string
  sentDate: string
  sentBy: string
  recipients: string[]
  type: "notice" | "reminder" | "announcement"
}

export type DemoLead = {
  id: string
  propertyId: string
  name: string
  email: string
  phone: string
  message: string
  status: "new" | "contacted" | "scheduled" | "converted" | "lost"
  createdDate: string
  lastContact?: string
}

export type DemoHouseGroup = {
  id: string
  propertyId: string
  name: string
  participants: string[] // tenant IDs + manager ID
  messages: DemoGroupMessage[]
  notices: DemoNotice[]
  createdDate: string
}

export type DemoGroupMessage = {
  id: string
  senderId: string
  senderName: string
  senderRole: "manager" | "tenant" | "agent"
  content: string
  timestamp: string
  type: "text" | "image" | "file" | "reminder" | "broadcast"
  fileUrl?: string
  fileName?: string
  replyTo?: string
  reactions?: { emoji: string; users: string[] }[]
  readBy?: string[]
  reminderData?: {
    reminderId: string
    title: string
    dueDate: string
  }
  broadcastData?: {
    broadcastId: string
    title: string
    type: "notice" | "announcement"
  }
}

export type DemoNotice = {
  id: string
  title: string
  content: string
  type: "notice" | "rule"
  createdBy: string
  createdAt: string
  isPinned: boolean
  isArchived: boolean
}

export type DemoStore = {
  users: DemoUser[]
  properties: DemoProperty[]
  reminders: DemoReminder[]
  reminderTemplates: DemoReminderTemplate[]
  broadcasts: DemoBroadcast[]
  leads: DemoLead[]
  houseGroups: DemoHouseGroup[] // Added house groups to store
  currentUserId: string
  userProperties: Record<string, string[]> // userId -> propertyIds for My Homes
  userManagedProperties: Record<string, string[]> // userId -> propertyIds for My Properties
}

const STORAGE_KEY = "myhouse.demoStore"

const createSeedData = (): DemoStore => ({
  currentUserId: "user-1",
  users: [
    {
      id: "user-1",
      name: "Alex Johnson",
      email: "alex@example.com",
      avatar: "/diverse-group.png",
      role: "tenant",
      phone: "+1 (555) 123-4567",
      verificationLevel: "verified",
      trustScore: 85,
    },
    {
      id: "manager-1",
      name: "Maria Santos-Rodriguez",
      email: "maria@example.com",
      avatar: "/professional-woman.png",
      role: "manager",
      phone: "+1 (555) 234-5678",
      verificationLevel: "premium",
      trustScore: 95,
    },
    {
      id: "agent-1",
      name: "Jonathan Chen",
      email: "jonathan@example.com",
      avatar: "/business-man.jpg",
      role: "agent",
      phone: "+1 (555) 345-6789",
      verificationLevel: "premium",
      trustScore: 92,
    },
    {
      id: "owner-1",
      name: "Sarah Kim",
      email: "sarah@example.com",
      avatar: "/professional-woman.png",
      role: "owner",
      phone: "+1 (555) 456-7890",
      verificationLevel: "verified",
      trustScore: 88,
    },
  ],
  properties: [
    {
      id: "prop-1",
      title: "Modern Downtown Apartment",
      address: "123 Main St, Downtown",
      rent: 2500,
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1200,
      images: ["/modern-apartment-living-room.png", "/modern-kitchen.jpg", "/bedroom-modern.jpg"],
      managerId: "manager-1",
      ownerId: "owner-1",
      tenantIds: ["user-1"],
      amenities: ["Gym", "Pool", "Parking", "Laundry"],
      availableDate: "2024-02-01",
      status: "occupied",
    },
    {
      id: "prop-2",
      title: "Luxury Penthouse Suite",
      address: "456 Oak Ave, Uptown",
      rent: 4200,
      bedrooms: 3,
      bathrooms: 3,
      sqft: 2000,
      images: ["/luxury-penthouse.png", "/luxury-kitchen.jpg", "/luxury-bedroom.jpg"],
      managerId: "agent-1",
      ownerId: "owner-1",
      tenantIds: [],
      amenities: ["Concierge", "Rooftop", "Gym", "Valet"],
      availableDate: "2024-03-15",
      status: "available",
    },
  ],
  reminderTemplates: [
    {
      id: "template-rent",
      name: "Rent Due",
      title: "Monthly Rent Payment Due",
      description: "Your monthly rent payment is due. Please ensure payment is made by the due date.",
      type: "rent",
      defaultDaysFromNow: 30,
    },
    {
      id: "template-inspection",
      name: "Property Inspection",
      title: "Scheduled Property Inspection",
      description: "A routine property inspection has been scheduled. Please ensure the property is accessible.",
      type: "inspection",
      defaultDaysFromNow: 7,
    },
    {
      id: "template-meeting",
      name: "Tenant Meeting",
      title: "Tenant Meeting Scheduled",
      description: "A meeting has been scheduled to discuss property matters.",
      type: "meeting",
      defaultDaysFromNow: 3,
    },
    {
      id: "template-maintenance",
      name: "Maintenance Notice",
      title: "Scheduled Maintenance",
      description: "Routine maintenance has been scheduled for your property.",
      type: "maintenance",
      defaultDaysFromNow: 5,
    },
  ],
  reminders: [
    {
      id: "rem-1",
      propertyId: "prop-1",
      title: "Monthly Rent Payment Due",
      description: "Your monthly rent payment is due. Please ensure payment is made by the due date.",
      dueDate: "2024-02-01",
      scheduledDate: "2024-01-25",
      type: "rent",
      status: "sent",
      createdBy: "manager-1",
      createdDate: "2024-01-20",
      templateId: "template-rent",
      recipients: ["user-1"],
      history: [
        {
          id: "hist-1",
          action: "scheduled",
          timestamp: "2024-01-20T10:00:00Z",
          status: "sent",
          notes: "Reminder scheduled for February rent",
        },
        {
          id: "hist-2",
          action: "sent",
          timestamp: "2024-01-25T09:00:00Z",
          status: "delivered",
          notes: "Reminder sent to tenant",
        },
      ],
    },
    {
      id: "rem-2",
      propertyId: "prop-1",
      title: "Scheduled Property Inspection",
      description: "A routine property inspection has been scheduled. Please ensure the property is accessible.",
      dueDate: "2024-02-15",
      scheduledDate: "2024-02-08",
      type: "inspection",
      status: "scheduled",
      createdBy: "manager-1",
      createdDate: "2024-01-28",
      templateId: "template-inspection",
      recipients: ["user-1"],
      history: [
        {
          id: "hist-3",
          action: "scheduled",
          timestamp: "2024-01-28T14:30:00Z",
          status: "sent",
          notes: "Inspection reminder scheduled",
        },
      ],
    },
  ],
  broadcasts: [
    {
      id: "broad-1",
      propertyId: "prop-1",
      title: "Building Maintenance Notice",
      message: "The building will undergo routine maintenance this weekend. Water may be temporarily unavailable.",
      sentDate: "2024-01-25",
      sentBy: "manager-1",
      recipients: ["user-1"],
      type: "notice",
    },
  ],
  leads: [
    {
      id: "lead-1",
      propertyId: "prop-2",
      name: "Emma Wilson",
      email: "emma@example.com",
      phone: "+1 (555) 567-8901",
      message: "Interested in viewing the penthouse suite. Available weekends.",
      status: "new",
      createdDate: "2024-01-28",
    },
    {
      id: "lead-2",
      propertyId: "prop-2",
      name: "David Brown",
      email: "david@example.com",
      phone: "+1 (555) 678-9012",
      message: "Looking for a 3BR apartment. When can I schedule a tour?",
      status: "contacted",
      createdDate: "2024-01-26",
      lastContact: "2024-01-27",
    },
  ],
  houseGroups: [
    {
      id: "house-prop-1",
      propertyId: "prop-1",
      name: "Modern Downtown Apartment - House Group",
      participants: ["user-1", "manager-1"],
      messages: [
        {
          id: "msg-1",
          senderId: "manager-1",
          senderName: "Maria Santos",
          senderRole: "manager",
          content: "Welcome to the house group! Use this chat for any building-related questions or announcements.",
          timestamp: "2024-01-20T09:00:00Z",
          type: "text",
          readBy: ["user-1"],
        },
        {
          id: "msg-2",
          senderId: "system",
          senderName: "System",
          senderRole: "manager",
          content: "Monthly rent payment reminder has been sent",
          timestamp: "2024-01-25T09:00:00Z",
          type: "reminder",
          reminderData: {
            reminderId: "rem-1",
            title: "Monthly Rent Payment Due",
            dueDate: "2024-02-01",
          },
          readBy: ["user-1"],
        },
      ],
      notices: [
        {
          id: "notice-1",
          title: "Quiet Hours Policy",
          content: "Quiet hours are from 10 PM to 8 AM on weekdays and 11 PM to 9 AM on weekends.",
          type: "rule",
          createdBy: "manager-1",
          createdAt: "2024-01-15",
          isPinned: true,
          isArchived: false,
        },
      ],
      createdDate: "2024-01-15T10:00:00Z",
    },
  ],
  userProperties: {
    "user-1": ["prop-1"], // Alex is tenant in prop-1
  },
  userManagedProperties: {
    "manager-1": ["prop-1"], // Maria manages prop-1
    "agent-1": ["prop-2"], // Jonathan manages prop-2
  },
})

class DemoStoreManager {
  private store: DemoStore

  constructor() {
    this.store = this.loadFromStorage()
  }

  private loadFromStorage(): DemoStore {
    if (typeof window === "undefined") return createSeedData()

    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        return JSON.parse(stored)
      }
    } catch (error) {
      console.warn("Failed to load demo store from localStorage:", error)
    }

    const seedData = createSeedData()
    this.saveToStorage(seedData)
    return seedData
  }

  private saveToStorage(store: DemoStore) {
    if (typeof window === "undefined") return

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
    } catch (error) {
      console.warn("Failed to save demo store to localStorage:", error)
    }
  }

  getStore(): DemoStore {
    return this.store
  }

  updateStore(updates: Partial<DemoStore>) {
    this.store = { ...this.store, ...updates }
    this.saveToStorage(this.store)
  }

  getCurrentUser(): DemoUser | undefined {
    return this.store.users.find((u) => u.id === this.store.currentUserId)
  }

  getUserProperties(userId: string): DemoProperty[] {
    const propertyIds = this.store.userProperties[userId] || []
    return this.store.properties.filter((p) => propertyIds.includes(p.id))
  }

  getManagedProperties(userId: string): DemoProperty[] {
    const propertyIds = this.store.userManagedProperties[userId] || []
    return this.store.properties.filter((p) => propertyIds.includes(p.id))
  }

  acceptTenantInvite(propertyId: string, userId: string = this.store.currentUserId): boolean {
    const property = this.store.properties.find((p) => p.id === propertyId)
    if (!property) return false

    // Add property to user's homes
    const currentProperties = this.store.userProperties[userId] || []
    if (!currentProperties.includes(propertyId)) {
      this.store.userProperties[userId] = [...currentProperties, propertyId]
    }

    // Add user to property's tenants
    if (!property.tenantIds.includes(userId)) {
      property.tenantIds.push(userId)
    }

    this.addTenantToHouseGroup(propertyId, userId)

    this.saveToStorage(this.store)
    return true
  }

  acceptManagerInvite(propertyId: string, userId: string = this.store.currentUserId): boolean {
    const property = this.store.properties.find((p) => p.id === propertyId)
    if (!property) return false

    // Add property to user's managed properties
    const currentManaged = this.store.userManagedProperties[userId] || []
    if (!currentManaged.includes(propertyId)) {
      this.store.userManagedProperties[userId] = [...currentManaged, propertyId]
    }

    // Update property's manager
    property.managerId = userId

    this.saveToStorage(this.store)
    return true
  }

  reset() {
    this.store = createSeedData()
    this.saveToStorage(this.store)
  }

  createReminder(reminder: Omit<DemoReminder, "id" | "createdDate" | "history">): string {
    const id = `rem-${Date.now()}`
    const newReminder: DemoReminder = {
      ...reminder,
      id,
      createdDate: new Date().toISOString(),
      history: [
        {
          id: `hist-${Date.now()}`,
          action: "scheduled",
          timestamp: new Date().toISOString(),
          status: "sent",
          notes: "Reminder created",
        },
      ],
    }

    this.store.reminders.push(newReminder)

    // Auto-add to house group feed
    this.addReminderToHouseGroup(id)

    this.saveToStorage(this.store)
    return id
  }

  resendReminder(reminderId: string): boolean {
    const reminder = this.store.reminders.find((r) => r.id === reminderId)
    if (!reminder) return false

    const historyEntry: DemoReminderHistory = {
      id: `hist-${Date.now()}`,
      action: "resent",
      timestamp: new Date().toISOString(),
      status: "delivered",
      notes: "Reminder resent",
    }

    reminder.history.push(historyEntry)
    reminder.status = "sent"
    this.saveToStorage(this.store)
    return true
  }

  getRemindersForProperty(propertyId: string): DemoReminder[] {
    return this.store.reminders.filter((r) => r.propertyId === propertyId)
  }

  getRemindersForUser(userId: string): DemoReminder[] {
    return this.store.reminders.filter((r) => r.recipients.includes(userId))
  }

  getAllRemindersForManager(userId: string): DemoReminder[] {
    const managedProperties = this.getManagedProperties(userId)
    const propertyIds = managedProperties.map((p) => p.id)
    return this.store.reminders.filter((r) => propertyIds.includes(r.propertyId))
  }

  getReminderTemplates(): DemoReminderTemplate[] {
    return this.store.reminderTemplates
  }

  updateReminderStatus(reminderId: string, status: DemoReminder["status"]): boolean {
    const reminder = this.store.reminders.find((r) => r.id === reminderId)
    if (!reminder) return false

    reminder.status = status
    this.saveToStorage(this.store)
    return true
  }

  addTenantToHouseGroup(propertyId: string, userId: string): boolean {
    let houseGroup = this.store.houseGroups.find((hg) => hg.propertyId === propertyId)

    if (!houseGroup) {
      // Create house group if it doesn't exist
      const property = this.store.properties.find((p) => p.id === propertyId)
      if (!property) return false

      houseGroup = {
        id: `house-${propertyId}`,
        propertyId,
        name: `${property.title} - House Group`,
        participants: [property.managerId],
        messages: [],
        notices: [],
        createdDate: new Date().toISOString(),
      }
      this.store.houseGroups.push(houseGroup)
    }

    // Add tenant to participants if not already there
    if (!houseGroup.participants.includes(userId)) {
      houseGroup.participants.push(userId)

      // Add welcome message
      const user = this.store.users.find((u) => u.id === userId)
      if (user) {
        const welcomeMessage: DemoGroupMessage = {
          id: `msg-${Date.now()}`,
          senderId: "system",
          senderName: "System",
          senderRole: "manager",
          content: `${user.name} has joined the house group!`,
          timestamp: new Date().toISOString(),
          type: "text",
          readBy: [],
        }
        houseGroup.messages.push(welcomeMessage)
      }
    }

    return true
  }

  getHouseGroupForProperty(propertyId: string): DemoHouseGroup | undefined {
    return this.store.houseGroups.find((hg) => hg.propertyId === propertyId)
  }

  addReminderToHouseGroup(reminderId: string): boolean {
    const reminder = this.store.reminders.find((r) => r.id === reminderId)
    if (!reminder) return false

    const houseGroup = this.getHouseGroupForProperty(reminder.propertyId)
    if (!houseGroup) return false

    const reminderMessage: DemoGroupMessage = {
      id: `msg-${Date.now()}`,
      senderId: "system",
      senderName: "System",
      senderRole: "manager",
      content: `Reminder: ${reminder.title}`,
      timestamp: new Date().toISOString(),
      type: "reminder",
      reminderData: {
        reminderId: reminder.id,
        title: reminder.title,
        dueDate: reminder.dueDate,
      },
      readBy: [],
    }

    houseGroup.messages.push(reminderMessage)
    this.saveToStorage(this.store)
    return true
  }

  addBroadcastToHouseGroup(broadcastId: string): boolean {
    const broadcast = this.store.broadcasts.find((b) => b.id === broadcastId)
    if (!broadcast) return false

    const houseGroup = this.getHouseGroupForProperty(broadcast.propertyId)
    if (!houseGroup) return false

    const broadcastMessage: DemoGroupMessage = {
      id: `msg-${Date.now()}`,
      senderId: broadcast.sentBy,
      senderName: this.store.users.find((u) => u.id === broadcast.sentBy)?.name || "Manager",
      senderRole: "manager",
      content: broadcast.message,
      timestamp: new Date().toISOString(),
      type: "broadcast",
      broadcastData: {
        broadcastId: broadcast.id,
        title: broadcast.title,
        type: broadcast.type,
      },
      readBy: [],
    }

    houseGroup.messages.push(broadcastMessage)
    this.saveToStorage(this.store)
    return true
  }

  createReminder(reminder: Omit<DemoReminder, "id" | "createdDate" | "history">): string {
    const id = `rem-${Date.now()}`
    const newReminder: DemoReminder = {
      ...reminder,
      id,
      createdDate: new Date().toISOString(),
      history: [
        {
          id: `hist-${Date.now()}`,
          action: "scheduled",
          timestamp: new Date().toISOString(),
          status: "sent",
          notes: "Reminder created",
        },
      ],
    }

    this.store.reminders.push(newReminder)

    // Auto-add to house group feed
    this.addReminderToHouseGroup(id)

    this.saveToStorage(this.store)
    return id
  }

  createBroadcast(broadcast: Omit<DemoBroadcast, "id" | "sentDate">): string {
    const id = `broad-${Date.now()}`
    const newBroadcast: DemoBroadcast = {
      ...broadcast,
      id,
      sentDate: new Date().toISOString().split("T")[0],
    }

    this.store.broadcasts.push(newBroadcast)

    // Auto-add to house group feed
    this.addBroadcastToHouseGroup(id)

    this.saveToStorage(this.store)
    return id
  }
}

export const demoStore = new DemoStoreManager()
