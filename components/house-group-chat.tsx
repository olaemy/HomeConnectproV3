"use client"
import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import {
  Send,
  ArrowLeft,
  Users,
  Pin,
  Archive,
  Plus,
  MoreVertical,
  Paperclip,
  ImageIcon,
  Eye,
  EyeOff,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { useMediaQuery } from "@/hooks/use-media-query"
import { useDemoStore } from "@/hooks/use-demo-store"
import { useRole } from "@/hooks/use-role"

interface HouseGroupProps {
  propertyId: string
  onBack: () => void
}

interface Notice {
  id: string
  title: string
  content: string
  type: "notice" | "rule"
  createdBy: string
  createdAt: string
  isPinned: boolean
  isArchived: boolean
}

interface GroupMessage {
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
}

export function HouseGroupChat({ propertyId, onBack }: HouseGroupProps) {
  const [activeTab, setActiveTab] = useState("chat")
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<GroupMessage[]>([])
  const [notices, setNotices] = useState<Notice[]>([])
  const [newNotice, setNewNotice] = useState({ title: "", content: "", type: "notice" as "notice" | "rule" })
  const [isCreateNoticeOpen, setIsCreateNoticeOpen] = useState(false)
  const [replyingTo, setReplyingTo] = useState<GroupMessage | null>(null)
  const [newMessageAnimation, setNewMessageAnimation] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const isDesktop = useMediaQuery("(min-width: 1024px)")
  const { properties, users, getHouseGroupForProperty } = useDemoStore()
  const { role } = useRole()

  const property = properties.find((p) => p.id === propertyId)
  const houseGroup = getHouseGroupForProperty(propertyId)

  const participants = houseGroup
    ? houseGroup.participants.map((id) => users.find((u) => u.id === id)).filter(Boolean)
    : []

  useEffect(() => {
    if (houseGroup) {
      const groupMessages = houseGroup.messages.map(
        (msg): GroupMessage => ({
          id: msg.id,
          senderId: msg.senderId,
          senderName: msg.senderName,
          senderRole: msg.senderRole,
          content: msg.content,
          timestamp: new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          type: msg.type as "text" | "image" | "file" | "reminder" | "broadcast",
          replyTo: msg.replyTo,
          reactions: msg.reactions,
          readBy: msg.readBy,
        }),
      )
      setMessages(groupMessages)

      setNotices(
        houseGroup.notices.map(
          (notice): Notice => ({
            id: notice.id,
            title: notice.title,
            content: notice.content,
            type: notice.type,
            createdBy: notice.createdBy,
            createdAt: notice.createdAt,
            isPinned: notice.isPinned,
            isArchived: notice.isArchived,
          }),
        ),
      )
    }
  }, [houseGroup])

  const sendMessage = () => {
    if (!message.trim()) return
    const newMessage: GroupMessage = {
      id: Date.now().toString(),
      senderId: "me",
      senderName: "You",
      senderRole: role as "manager" | "tenant" | "agent",
      content: message,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      type: "text",
      replyTo: replyingTo?.id,
      readBy: [],
    }
    setMessages((prev) => [...prev, newMessage])
    setMessage("")
    setReplyingTo(null)

    setNewMessageAnimation(newMessage.id)
    setTimeout(() => setNewMessageAnimation(null), 1000)
  }

  const createNotice = () => {
    if (!newNotice.title.trim() || !newNotice.content.trim()) return
    const notice: Notice = {
      id: Date.now().toString(),
      title: newNotice.title,
      content: newNotice.content,
      type: newNotice.type,
      createdBy: "You",
      createdAt: new Date().toISOString().split("T")[0],
      isPinned: false,
      isArchived: false,
    }
    setNotices((prev) => [notice, ...prev])
    setNewNotice({ title: "", content: "", type: "notice" })
    setIsCreateNoticeOpen(false)
  }

  const togglePin = (noticeId: string) => {
    setNotices((prev) =>
      prev.map((notice) => (notice.id === noticeId ? { ...notice, isPinned: !notice.isPinned } : notice)),
    )
  }

  const toggleArchive = (noticeId: string) => {
    setNotices((prev) =>
      prev.map((notice) => (notice.id === noticeId ? { ...notice, isArchived: !notice.isArchived } : notice)),
    )
  }

  const activeNotices = notices.filter((n) => !n.isArchived)
  const archivedNotices = notices.filter((n) => n.isArchived)
  const pinnedNotices = activeNotices.filter((n) => n.isPinned)
  const regularNotices = activeNotices.filter((n) => !n.isPinned)

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900">
      <div className="sticky top-0 z-10 p-4 border-b border-gray-200 dark:border-gray-800 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="mr-3 min-h-[44px] min-w-[44px] hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h3
                className="font-semibold text-lg truncate"
                title={houseGroup?.name || property?.title || "House Group"}
              >
                {houseGroup?.name || property?.title || "House Group"}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <Users size={14} className="text-gray-500" />
                <span className="text-sm text-gray-500">{participants.length} participants</span>
                <div className="flex gap-1">
                  {participants.slice(0, 3).map((participant, idx) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {participant?.role === "manager" ? "Manager" : participant?.role === "agent" ? "Agent" : "Tenant"}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="min-h-[44px] min-w-[44px] hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <MoreVertical size={20} />
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="chat" className="min-h-[44px] transition-all duration-200">
              Group Chat
            </TabsTrigger>
            <TabsTrigger value="notices" className="min-h-[44px] transition-all duration-200">
              Notices & Rules
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <TabsContent value="chat" className="flex-1 flex flex-col m-0">
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: newMessageAnimation === msg.id ? [1, 1.05, 1] : 1,
              }}
              transition={{
                duration: 0.3,
                scale: { duration: 0.6, times: [0, 0.5, 1] },
              }}
              className={`flex ${msg.senderId === "me" ? "justify-end" : "justify-start"}`}
            >
              <div className="max-w-[80%] group">
                {msg.senderId !== "me" && (
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-gray-600 truncate" title={msg.senderName}>
                      {msg.senderName}
                    </span>
                    <Badge variant="secondary" className="text-xs flex-shrink-0">
                      {msg.senderRole === "manager" ? "Manager" : msg.senderRole === "agent" ? "Agent" : "Tenant"}
                    </Badge>
                    {msg.type === "reminder" && (
                      <Badge variant="outline" className="text-xs bg-blue-50 text-blue-600 flex-shrink-0">
                        Reminder
                      </Badge>
                    )}
                    {msg.type === "broadcast" && (
                      <Badge variant="outline" className="text-xs bg-purple-50 text-purple-600 flex-shrink-0">
                        Broadcast
                      </Badge>
                    )}
                  </div>
                )}

                {msg.replyTo && (
                  <div className="text-xs text-gray-500 mb-1 pl-2 border-l-2 border-gray-300">
                    Replying to previous message
                  </div>
                )}

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`${
                    msg.senderId === "me"
                      ? "bg-gradient-to-r from-purple-500 to-pink-600 text-white"
                      : msg.type === "reminder"
                        ? "bg-blue-50 border border-blue-200 text-blue-800"
                        : msg.type === "broadcast"
                          ? "bg-purple-50 border border-purple-200 text-purple-800"
                          : "bg-gray-100 dark:bg-gray-800"
                  } rounded-2xl px-4 py-2 relative transition-all duration-200 cursor-pointer`}
                >
                  <p className="text-sm break-words">{msg.content}</p>

                  <div className="flex items-center justify-between mt-1">
                    <p
                      className={`text-xs ${
                        msg.senderId === "me"
                          ? "text-white/70"
                          : msg.type === "reminder" || msg.type === "broadcast"
                            ? "text-current opacity-70"
                            : "text-gray-500"
                      }`}
                    >
                      {msg.timestamp}
                    </p>
                    {msg.senderId === "me" && (
                      <div className="flex items-center gap-1">
                        {msg.readBy && msg.readBy.length > 0 ? (
                          <Eye size={12} className="text-white/70" />
                        ) : (
                          <EyeOff size={12} className="text-white/50" />
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-gray-200 dark:border-gray-800 pb-safe">
          {replyingTo && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-3 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500">Replying to {replyingTo.senderName}</p>
                  <p className="text-sm truncate" title={replyingTo.content}>
                    {replyingTo.content}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setReplyingTo(null)}
                  className="min-h-[44px] min-w-[44px] hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  ×
                </Button>
              </div>
            </motion.div>
          )}
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="icon"
              className="flex-shrink-0 min-h-[44px] min-w-[44px] hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <Paperclip size={20} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="flex-shrink-0 min-h-[44px] min-w-[44px] hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <ImageIcon size={20} />
            </Button>
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
              className="pr-12 bg-gray-100 dark:bg-gray-800 border-0 rounded-full min-h-[44px] focus:ring-2 focus:ring-purple-500 transition-all duration-200"
            />
            <Button
              onClick={sendMessage}
              disabled={!message.trim()}
              className="rounded-full min-w-[44px] min-h-[44px] p-0 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 flex-shrink-0 transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg"
            >
              <Send size={16} />
            </Button>
          </div>
        </div>
      </TabsContent>

      <TabsContent value="notices" className="flex-1 flex flex-col m-0">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">Notices & House Rules</h4>
            {(role === "manager" || role === "agent") && (
              <Dialog open={isCreateNoticeOpen} onOpenChange={setIsCreateNoticeOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-gradient-to-r from-purple-500 to-pink-600">
                    <Plus size={16} className="mr-2" />
                    Create
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create Notice or Rule</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium">Type</label>
                      <Tabs
                        value={newNotice.type}
                        onValueChange={(value) =>
                          setNewNotice((prev) => ({ ...prev, type: value as "notice" | "rule" }))
                        }
                      >
                        <TabsList className="grid w-full grid-cols-2">
                          <TabsTrigger value="notice">Notice</TabsTrigger>
                          <TabsTrigger value="rule">House Rule</TabsTrigger>
                        </TabsList>
                      </Tabs>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Title</label>
                      <Input
                        value={newNotice.title}
                        onChange={(e) => setNewNotice((prev) => ({ ...prev, title: e.target.value }))}
                        placeholder="Enter title..."
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Content</label>
                      <Textarea
                        value={newNotice.content}
                        onChange={(e) => setNewNotice((prev) => ({ ...prev, content: e.target.value }))}
                        placeholder="Enter content..."
                        rows={4}
                      />
                    </div>
                    <Button onClick={createNotice} className="w-full">
                      Create {newNotice.type === "notice" ? "Notice" : "Rule"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {pinnedNotices.length > 0 && (
            <div className="p-4 border-b border-gray-100 dark:border-gray-800">
              <h5 className="text-sm font-medium text-gray-600 mb-3 flex items-center gap-2">
                <Pin size={14} />
                Pinned
              </h5>
              <div className="space-y-3">
                {pinnedNotices.map((notice) => (
                  <div
                    key={notice.id}
                    className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h6 className="font-medium">{notice.title}</h6>
                          <Badge variant={notice.type === "rule" ? "destructive" : "default"} className="text-xs">
                            {notice.type === "rule" ? "Rule" : "Notice"}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{notice.content}</p>
                        <p className="text-xs text-gray-500">
                          By {notice.createdBy} • {notice.createdAt}
                        </p>
                      </div>
                      {(role === "manager" || role === "agent") && (
                        <div className="flex gap-1 ml-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => togglePin(notice.id)}>
                            <Pin size={14} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => toggleArchive(notice.id)}
                          >
                            <Archive size={14} />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {regularNotices.length > 0 && (
            <div className="p-4">
              <div className="space-y-3">
                {regularNotices.map((notice) => (
                  <div key={notice.id} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h6 className="font-medium">{notice.title}</h6>
                          <Badge variant={notice.type === "rule" ? "destructive" : "default"} className="text-xs">
                            {notice.type === "rule" ? "Rule" : "Notice"}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{notice.content}</p>
                        <p className="text-xs text-gray-500">
                          By {notice.createdBy} • {notice.createdAt}
                        </p>
                      </div>
                      {(role === "manager" || role === "agent") && (
                        <div className="flex gap-1 ml-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => togglePin(notice.id)}>
                            <Pin size={14} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => toggleArchive(notice.id)}
                          >
                            <Archive size={14} />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {archivedNotices.length > 0 && (
            <div className="p-4 border-t border-gray-200 dark:border-gray-800">
              <h5 className="text-sm font-medium text-gray-600 mb-3 flex items-center gap-2">
                <Archive size={14} />
                Archived ({archivedNotices.length})
              </h5>
              <div className="space-y-2">
                {archivedNotices.map((notice) => (
                  <div key={notice.id} className="bg-gray-100 dark:bg-gray-800 rounded p-2 opacity-60">
                    <div className="flex items-center justify-between">
                      <div>
                        <h6 className="text-sm font-medium">{notice.title}</h6>
                        <p className="text-xs text-gray-500">Archived • {notice.createdAt}</p>
                      </div>
                      {(role === "manager" || role === "agent") && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          onClick={() => toggleArchive(notice.id)}
                        >
                          <Archive size={12} />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </TabsContent>
    </div>
  )
}
