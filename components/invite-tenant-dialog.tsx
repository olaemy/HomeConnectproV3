"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useToast } from "@/hooks/use-toast"
import { Copy, Link, UserPlus, CheckCircle2 } from "lucide-react"

interface InviteTenantDialogProps {
  propertyId: string
  propertyTitle: string
  trigger?: React.ReactNode
}

export function InviteTenantDialog({ propertyId, propertyTitle, trigger }: InviteTenantDialogProps) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  // Generate demo invite link
  const inviteLink = `${typeof window !== "undefined" ? window.location.origin : ""}/my-homes?acceptInvite=tenant&propertyId=${propertyId}`

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink)
      setCopied(true)
      toast({
        title: "Link Copied",
        description: "Tenant invite link has been copied to clipboard",
      })
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast({
        title: "Copy Failed",
        description: "Failed to copy link. Please copy manually.",
        variant: "destructive",
      })
    }
  }

  const InviteContent = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <Link className="w-8 h-8 text-purple-600" />
        </div>
        <h3 className="text-lg font-semibold mb-2">Tenant Invite Link</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Share this link with potential tenants for <strong>{propertyTitle}</strong>
        </p>
      </div>

      <div className="space-y-4">
        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border">
          <p className="text-sm font-mono break-all text-gray-700 dark:text-gray-300">{inviteLink}</p>
        </div>

        <Button onClick={handleCopyLink} className="w-full" variant={copied ? "outline" : "default"}>
          {copied ? (
            <>
              <CheckCircle2 className="w-4 h-4 mr-2" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-2" />
              Copy Invite Link
            </>
          )}
        </Button>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">How it works:</h4>
        <ul className="text-sm text-blue-700 dark:text-blue-200 space-y-1">
          <li>• Tenant clicks the link and it opens their My Homes dashboard</li>
          <li>• The property is automatically added to their homes list</li>
          <li>• They can then access house group chat and property information</li>
          <li>• You'll be notified when they accept the invitation</li>
        </ul>
      </div>

      <Button variant="outline" onClick={() => setOpen(false)} className="w-full">
        Done
      </Button>
    </div>
  )

  // Mobile: Sheet, Desktop: Dialog
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          {trigger || (
            <Button>
              <UserPlus className="w-4 h-4 mr-2" />
              Invite Tenant
            </Button>
          )}
        </SheetTrigger>
        <SheetContent side="bottom" className="h-[80vh]">
          <SheetHeader>
            <SheetTitle>Invite Tenant</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            <InviteContent />
          </div>
        </SheetContent>
      </Sheet>
    )
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button>
            <UserPlus className="w-4 h-4 mr-2" />
            Invite Tenant
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Invite Tenant</DialogTitle>
        </DialogHeader>
        <InviteContent />
      </DialogContent>
    </Dialog>
  )
}
