"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Building2, Shield, Home, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useRole } from "@/hooks/use-role"
import { toast } from "sonner"

interface RoleOption {
  id: "property" | "agent" | "tenant"
  title: string
  description: string
  icon: React.ComponentType<any>
  route: string
  color: string
}

const roleOptions: RoleOption[] = [
  {
    id: "property",
    title: "Add Property",
    description: "Manage as Landlord/Owner",
    icon: Building2,
    route: "/my-properties",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "agent",
    title: "List as Agent",
    description: "Market properties professionally",
    icon: Shield,
    route: "/agent",
    color: "from-blue-500 to-purple-500",
  },
  {
    id: "tenant",
    title: "Find a Home",
    description: "Continue as Tenant",
    icon: Home,
    route: "/my-homes",
    color: "from-emerald-500 to-teal-500",
  },
]

interface RoleSelectionModalProps {
  isOpen: boolean
  onClose: () => void
}

export function RoleSelectionModal({ isOpen, onClose }: RoleSelectionModalProps) {
  const [selectedRole, setSelectedRole] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { setRole } = useRole()
  const router = useRouter()

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId)
  }

  const handleContinue = async () => {
    if (!selectedRole) return

    setIsLoading(true)

    try {
      const selectedOption = roleOptions.find((r) => r.id === selectedRole)
      if (!selectedOption) return

      // Set role based on selection
      let userRole: "tenant" | "manager" | "owner" | "agent"
      switch (selectedRole) {
        case "property":
          userRole = "owner"
          break
        case "agent":
          userRole = "agent"
          break
        case "tenant":
          userRole = "tenant"
          break
        default:
          userRole = "tenant"
      }

      setRole(userRole)
      toast.success(`Welcome! You're now set up as ${selectedOption.title}`)

      // Close modal and redirect
      onClose()
      router.push(selectedOption.route)
    } catch (error) {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md mx-auto bg-white/95 backdrop-blur-lg border-0 shadow-2xl">
        <DialogHeader className="text-center pb-2">
          <DialogTitle className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Choose Your Role
          </DialogTitle>
          <p className="text-sm text-muted-foreground mt-1">Select how you'd like to use HouseConnect</p>
        </DialogHeader>

        <div className="space-y-3 py-2">
          {roleOptions.map((role) => {
            const Icon = role.icon
            const isSelected = selectedRole === role.id

            return (
              <motion.div
                key={role.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <Card
                  className={`cursor-pointer transition-all duration-200 border-2 ${
                    isSelected
                      ? "border-purple-500 bg-purple-50/50 shadow-lg shadow-purple-500/20"
                      : "border-gray-200 hover:border-purple-300 hover:shadow-md"
                  }`}
                  onClick={() => handleRoleSelect(role.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      {/* Icon */}
                      <div className={`p-3 rounded-xl bg-gradient-to-r ${role.color} flex-shrink-0`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-lg text-foreground mb-1">{role.title}</h3>
                        <p className="text-sm text-muted-foreground">{role.description}</p>
                      </div>

                      {/* Selection indicator */}
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex-shrink-0 transition-all duration-200 ${
                          isSelected ? "border-purple-500 bg-purple-500" : "border-gray-300"
                        }`}
                      >
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-full h-full rounded-full bg-white scale-50"
                          />
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Continue Button */}
        <div className="pt-4 space-y-4">
          <Button
            onClick={handleContinue}
            disabled={!selectedRole || isLoading}
            className="w-full h-12 btn-glossy text-base font-semibold"
            size="lg"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Setting up...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                Continue
                <ArrowRight className="h-4 w-4" />
              </div>
            )}
          </Button>

          {/* Help Text */}
          <p className="text-xs text-center text-muted-foreground px-4">
            Your choice sets up your role in HouseConnect. You can always add/change roles later in Profile → Roles.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  )
}
