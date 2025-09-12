"use client"

import { useState } from "react"
import { Upload, CheckCircle, Clock, AlertCircle, FileText, Camera, Shield } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface VerificationDocument {
  id: string
  type: "license" | "insurance" | "certification" | "identity"
  name: string
  status: "pending" | "approved" | "rejected" | "not_submitted"
  uploadedAt?: string
  expiryDate?: string
  rejectionReason?: string
}

const mockDocuments: VerificationDocument[] = [
  {
    id: "1",
    type: "license",
    name: "Real Estate License",
    status: "approved",
    uploadedAt: "2024-01-10T10:00:00Z",
    expiryDate: "2025-12-31",
  },
  {
    id: "2",
    type: "insurance",
    name: "Professional Liability Insurance",
    status: "pending",
    uploadedAt: "2024-01-14T14:30:00Z",
    expiryDate: "2024-12-31",
  },
  {
    id: "3",
    type: "certification",
    name: "Property Management Certification",
    status: "not_submitted",
  },
  {
    id: "4",
    type: "identity",
    name: "Government ID",
    status: "rejected",
    uploadedAt: "2024-01-12T09:15:00Z",
    rejectionReason: "Document image is unclear. Please upload a clearer photo.",
  },
]

const statusConfig = {
  approved: { color: "bg-green-500", label: "Approved", icon: CheckCircle },
  pending: { color: "bg-yellow-500", label: "Pending Review", icon: Clock },
  rejected: { color: "bg-red-500", label: "Rejected", icon: AlertCircle },
  not_submitted: { color: "bg-gray-500", label: "Not Submitted", icon: Upload },
}

const documentTypeConfig = {
  license: { label: "Real Estate License", icon: FileText, required: true },
  insurance: { label: "Professional Insurance", icon: Shield, required: true },
  certification: { label: "Certifications", icon: FileText, required: false },
  identity: { label: "Government ID", icon: Camera, required: true },
}

export default function AgentVerificationPage() {
  const [selectedDocument, setSelectedDocument] = useState<VerificationDocument | null>(null)

  const getVerificationProgress = () => {
    const requiredDocs = mockDocuments.filter((doc) => documentTypeConfig[doc.type].required)
    const approvedRequired = requiredDocs.filter((doc) => doc.status === "approved").length
    return Math.round((approvedRequired / requiredDocs.length) * 100)
  }

  const getStatusCounts = () => {
    return {
      approved: mockDocuments.filter((d) => d.status === "approved").length,
      pending: mockDocuments.filter((d) => d.status === "pending").length,
      rejected: mockDocuments.filter((d) => d.status === "rejected").length,
      not_submitted: mockDocuments.filter((d) => d.status === "not_submitted").length,
    }
  }

  const progress = getVerificationProgress()
  const statusCounts = getStatusCounts()

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Agent Verification</h1>
          <p className="text-gray-600 dark:text-gray-400">Complete your verification to unlock full agent features</p>
        </div>
        <Badge variant={progress === 100 ? "default" : "secondary"} className="mt-4 md:mt-0">
          {progress === 100 ? "Fully Verified" : "Verification In Progress"}
        </Badge>
      </div>

      {/* Progress Overview */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="mr-2 h-5 w-5 text-purple-600" />
            Verification Progress
          </CardTitle>
          <CardDescription>Complete all required documents to become a verified agent</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Overall Progress</span>
              <span className="text-sm font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-3" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              {Object.entries(statusCounts).map(([status, count]) => (
                <div key={status} className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{count}</div>
                  <div className="text-sm text-gray-600 capitalize">{status.replace("_", " ")}</div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Document Management */}
      <Tabs defaultValue="documents" className="space-y-4">
        <TabsList>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="status">Verification Status</TabsTrigger>
        </TabsList>

        <TabsContent value="documents" className="space-y-4">
          <div className="grid gap-4">
            {mockDocuments.map((doc) => {
              const StatusIcon = statusConfig[doc.status].icon
              const DocIcon = documentTypeConfig[doc.type].icon
              const isRequired = documentTypeConfig[doc.type].required

              return (
                <Card key={doc.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                          <DocIcon className="h-6 w-6 text-purple-600" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2 mb-1">
                            <h3 className="font-semibold">{documentTypeConfig[doc.type].label}</h3>
                            {isRequired && (
                              <Badge variant="outline" className="text-xs">
                                Required
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center space-x-2">
                            <Badge className={`${statusConfig[doc.status].color} text-white`}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {statusConfig[doc.status].label}
                            </Badge>
                            {doc.uploadedAt && (
                              <span className="text-xs text-gray-500">
                                Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                          {doc.expiryDate && (
                            <p className="text-xs text-gray-500 mt-1">
                              Expires: {new Date(doc.expiryDate).toLocaleDateString()}
                            </p>
                          )}
                          {doc.rejectionReason && <p className="text-xs text-red-600 mt-1">{doc.rejectionReason}</p>}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {doc.status === "not_submitted" || doc.status === "rejected" ? (
                          <Button className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700">
                            <Upload className="w-4 h-4 mr-2" />
                            Upload
                          </Button>
                        ) : (
                          <Button variant="outline">View Document</Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="status" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Verification Benefits</CardTitle>
              <CardDescription>Complete verification unlocks these agent features</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Verified Agent Badge on all listings</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Priority placement in search results</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Access to premium lead management tools</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Enhanced public profile visibility</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span>Direct client messaging capabilities</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
