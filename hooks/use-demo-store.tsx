"use client"

import { useState, useEffect } from "react"
import { demoStore, type DemoStore, type DemoUser, type DemoProperty, type DemoHouseGroup } from "@/lib/demo-store"
import { useRole } from "./use-role"

export function useDemoStore() {
  const [store, setStore] = useState<DemoStore>(demoStore.getStore())
  const { role } = useRole()

  useEffect(() => {
    setStore(demoStore.getStore())
  }, [role])

  const refreshStore = () => {
    setStore(demoStore.getStore())
  }

  const getCurrentUser = (): DemoUser | undefined => {
    return demoStore.getCurrentUser()
  }

  const getUserProperties = (userId?: string): DemoProperty[] => {
    const targetUserId = userId || store.currentUserId
    return demoStore.getUserProperties(targetUserId)
  }

  const getManagedProperties = (userId?: string): DemoProperty[] => {
    const targetUserId = userId || store.currentUserId
    return demoStore.getManagedProperties(targetUserId)
  }

  const getPropertyById = (propertyId: string): DemoProperty | undefined => {
    return store.properties.find((p) => p.id === propertyId)
  }

  const getUserById = (userId: string): DemoUser | undefined => {
    return store.users.find((u) => u.id === userId)
  }

  const getRemindersForProperty = (propertyId: string) => {
    return store.reminders.filter((r) => r.propertyId === propertyId)
  }

  const getBroadcastsForProperty = (propertyId: string) => {
    return store.broadcasts.filter((b) => b.propertyId === propertyId)
  }

  const getLeadsForProperty = (propertyId: string) => {
    return store.leads.filter((l) => l.propertyId === propertyId)
  }

  const getHouseGroupForProperty = (propertyId: string): DemoHouseGroup | undefined => {
    return demoStore.getHouseGroupForProperty(propertyId)
  }

  const addTenantToHouseGroup = (propertyId: string, userId?: string): boolean => {
    const targetUserId = userId || store.currentUserId
    const success = demoStore.addTenantToHouseGroup(propertyId, targetUserId)
    if (success) {
      refreshStore()
    }
    return success
  }

  const createReminder = (reminder: Parameters<typeof demoStore.createReminder>[0]): string => {
    const id = demoStore.createReminder(reminder)
    refreshStore()
    return id
  }

  const createBroadcast = (broadcast: Parameters<typeof demoStore.createBroadcast>[0]): string => {
    const id = demoStore.createBroadcast(broadcast)
    refreshStore()
    return id
  }

  return {
    store,
    refreshStore,
    getCurrentUser,
    getUserProperties,
    getManagedProperties,
    getPropertyById,
    getUserById,
    getRemindersForProperty,
    getBroadcastsForProperty,
    getLeadsForProperty,
    getHouseGroupForProperty,
    addTenantToHouseGroup,
    createReminder,
    createBroadcast,
    demoStore, // Direct access for advanced operations
    // Expose additional store data
    users: store.users,
    properties: store.properties,
    houseGroups: store.houseGroups,
  }
}
