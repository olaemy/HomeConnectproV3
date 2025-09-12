"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useRole } from "@/hooks/use-role"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Home, Building2, Crown, Shield, ArrowRight, CheckCircle } from "lucide-react"
import { toast } from "sonner"

type UserRole = "tenant" | "manager" | "owner" | "agent"

interface RoleOption {
  id: UserRole
  title: string
  description: string
  icon: React.ComponentType<any>
  benefits: string[]
  color: string
}

const roleOptions: RoleOption[] = [
  {
    id: "tenant",
    title: "Tenant",
    description: "Find and manage your rental homes",
    icon: Home,
    benefits: ["Browse available properties", "Communicate with managers", "Track rent and maintenance"],
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "manager",
    title: "Property Manager",
    description: "Manage properties for owners",
    icon: Building2,
    benefits: ["Manage multiple properties", "Handle tenant communications", "Track maintenance and rent"],
    color: "from-blue-500 to-purple-500",
  },
  {
    id: "owner",
    title: "Property Owner",
    description: "Own and oversee your properties",
    icon: Crown,
    benefits: ["Assign property managers", "Monitor property performance", "Receive rental income"],
    color: "from-amber-500 to-orange-500",
  },
  {
    id: "agent",
    title: "Real Estate Agent",
    description: "List and market properties professionally",
    icon: Shield,
    benefits: ["Professional listings", "Lead management", "Verified agent status"],
    color: "from-emerald-500 to-teal-500",
  },
]

export default function OnboardingPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { setRole } = useRole()
  const router = useRouter()

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role)
  }

  const handleConfirm = async () => {
    if (!selectedRole) return

    setIsLoading(true)

    try {
      // Set the role using the useRole hook
      setRole(selectedRole)

      // Show success toast
      toast.success(`Welcome! You're now set up as a ${roleOptions.find((r) => r.id === selectedRole)?.title}`)

      router.push("/discover")
    } catch (error) {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pb-safe">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-sm border-b border-purple-100">
        <div className="container mx-auto px-4 py-4">
          <div className="max-w-md mx-auto text-center">
            <h1 className="text-2xl font-bold text-foreground mb-2">Welcome to MyHouse</h1>
            <p className="text-muted-foreground text-sm">Choose your role to get started</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-md mx-auto space-y-4">
          {roleOptions.map((role) => {
            const Icon = role.icon
            const isSelected = selectedRole === role.id

            return (
              <Card
                key={role.id}
                className={`cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] ${
                  isSelected ? "ring-2 ring-primary shadow-lg scale-[1.02]" : "hover:shadow-md"
                }`}
                onClick={() => handleRoleSelect(role.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div className={`p-3 rounded-xl bg-gradient-to-r ${role.color} flex-shrink-0`}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-lg text-foreground">{role.title}</h3>
                        {isSelected && <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />}
                      </div>

                      <p className="text-muted-foreground text-sm mb-3">{role.description}</p>

                      {/* Benefits */}
                      <div className="space-y-1">
                        {role.benefits.map((benefit, index) => (
                          <div key={index} className="flex items-center gap-2 text-xs text-muted-foreground">
                            <div className="h-1 w-1 bg-primary rounded-full flex-shrink-0" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}

          {/* Continue Button */}
          <div className="pt-4">
            <Button
              onClick={handleConfirm}
              disabled={!selectedRole || isLoading}
              className="w-full h-12 text-base font-medium"
              size="lg"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Setting up...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  Continue as {selectedRole && roleOptions.find((r) => r.id === selectedRole)?.title}
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </Button>
          </div>

          {/* Help Text */}
          <div className="text-center pt-4">
            <p className="text-xs text-muted-foreground">You can change your role anytime in settings</p>
          </div>
        </div>
      </div>
    </div>
  )
}
