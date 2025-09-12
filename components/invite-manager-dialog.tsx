"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useToast } from "@/hooks/use-toast"
import { useDemoStore } from "@/hooks/use-demo-store"
import { useRole } from "@/hooks/use-role"
import { UserPlus, Mail, Shield, RotateCcw, X, Edit, AlertCircle, CheckCircle2 } from "lucide-react"

interface InviteManagerDialogProps {
  propertyId: string
  currentManagerId?: string
  trigger?: React.ReactNode
}

export function InviteManagerDialog({ propertyId, currentManagerId, trigger }: InviteManagerDialogProps) {
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const { toast } = useToast()
  const { store, updateStore } = useDemoStore()
  const { role } = useRole()

  const currentManager = currentManagerId ? store.users.find((u) => u.id === currentManagerId) : null
  const property = store.properties.find((p) => p.id === propertyId)

  // Check if there's a pending invite for this property
  const hasPendingInvite = false // In real app, check pending invites

  const handleInviteManager = async () => {
    if (!email && !phone) {
      toast({
        title: "Error",
        description: "Please provide either email or phone number",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // In demo, just show success
    toast({
      title: "Manager Invite Sent",
      description: `Invitation sent to ${email || phone}. They will receive an email with instructions.`,
    })

    setEmail("")
    setPhone("")
    setIsLoading(false)
    setOpen(false)
  }

  const handleResendInvite = () => {
    toast({
      title: "Invite Resent",
      description: "Manager invitation has been resent successfully.",
    })
  }

  const handleRevokeInvite = () => {
    toast({
      title: "Invite Revoked",
      description: "Manager invitation has been revoked.",
    })
  }

  const handleChangeManager = () => {
    setOpen(true)
  }

  const ManagerCard = () => {
    if (!currentManager && !hasPendingInvite) {
      // No manager assigned
      return (
        <Card className="border-dashed border-2 border-gray-300 dark:border-gray-600">
          <CardContent className="p-6 text-center">
            <UserPlus className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="font-semibold mb-2">No Manager Assigned</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Assign a property manager to handle tenant communications and maintenance.
            </p>
            <Button onClick={() => setOpen(true)} className="w-full">
              <UserPlus className="w-4 h-4 mr-2" />
              Assign Manager
            </Button>
          </CardContent>
        </Card>
      )
    }

    if (hasPendingInvite) {
      // Pending invite
      return (
        <Card className="border-orange-200 bg-orange-50 dark:bg-orange-900/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/40 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold">Manager Invite Pending</h3>
                  <p className="text-sm text-gray-600">Sent 2 days ago • Expires in 5 days</p>
                </div>
              </div>
              <Badge variant="outline" className="bg-orange-100 text-orange-700">
                Pending
              </Badge>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={handleResendInvite}>
                <RotateCcw className="w-4 h-4 mr-1" />
                Resend
              </Button>
              <Button size="sm" variant="outline" onClick={handleRevokeInvite}>
                <X className="w-4 h-4 mr-1" />
                Revoke
              </Button>
            </div>
          </CardContent>
        </Card>
      )
    }

    // Manager assigned
    return (
      <Card className="border-green-200 bg-green-50 dark:bg-green-900/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={currentManager?.avatar || "/placeholder.svg"} />
                <AvatarFallback>
                  {currentManager?.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-semibold">{currentManager?.name}</h3>
                <p className="text-sm text-gray-600">{currentManager?.email}</p>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="outline" className="bg-green-100 text-green-700">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Active Manager
                  </Badge>
                  {currentManager?.verificationLevel === "premium" && (
                    <Badge variant="outline" className="bg-blue-100 text-blue-700">
                      <Shield className="w-3 h-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" onClick={handleChangeManager}>
              <Edit className="w-4 h-4 mr-1" />
              Change Manager
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const InviteForm = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="manager@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="text-center text-sm text-gray-500">or</div>
        <div>
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+1 (555) 123-4567"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-blue-900 dark:text-blue-100 mb-1">Privacy Protection</p>
            <p className="text-blue-700 dark:text-blue-200">
              Tenants will only see the manager's information, not the owner's details. This protects your privacy while
              maintaining professional property management.
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button onClick={handleInviteManager} disabled={isLoading || (!email && !phone)} className="flex-1">
          {isLoading ? "Sending..." : "Send Invitation"}
        </Button>
        <Button variant="outline" onClick={() => setOpen(false)}>
          Cancel
        </Button>
      </div>
    </div>
  )

  // Mobile: Sheet, Desktop: Dialog
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768

  if (isMobile) {
    return (
      <div className="space-y-4">
        <ManagerCard />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>{trigger || <div />}</SheetTrigger>
          <SheetContent side="bottom" className="h-[80vh]">
            <SheetHeader>
              <SheetTitle>Assign Property Manager</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <InviteForm />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <ManagerCard />
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>{trigger || <div />}</DialogTrigger>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Assign Property Manager</DialogTitle>
          </DialogHeader>
          <InviteForm />
        </DialogContent>
      </Dialog>
    </div>
  )
}
