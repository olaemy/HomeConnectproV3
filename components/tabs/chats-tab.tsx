"use client"
import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Send,
  ArrowLeft,
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  ImageIcon,
  Star,
  StarOff,
  Reply,
  Smile,
  Eye,
  EyeOff,
  Users,
  Search,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useMediaQuery } from "@/hooks/use-media-query"
import { SafetySystem } from "@/lib/safety-system"
import { useSafeMode } from "@/contexts/safe-mode"
import { HouseGroupChat } from "@/components/house-group-chat"

interface Chat {
  id: string
  name: string
  avatar: string
  lastMessage: string
  timestamp: string
  unread: number
  online: boolean
  type: "direct" | "group"
  role?: "manager" | "agent" | "tenant"
  isStarred: boolean
  participants?: string[]
  houseName?: string
}

interface Message {
  id: string
  senderId: string
  senderName: string
  senderRole: "manager" | "agent" | "tenant"
  content: string
  timestamp: string
  type: "text" | "image" | "file"
  fileUrl?: string
  fileName?: string
  replyTo?: string
  reactions?: { emoji: string; users: string[] }[]
  readBy?: string[]
}

const mockChats: Chat[] = [
  {
    id: "1",
    name: "Sarah Chen",
    avatar: "/placeholder.svg?height=50&width=50",
    lastMessage: "That sounds perfect! When can we schedule a viewing?",
    timestamp: "2m ago",
    unread: 2,
    online: true,
    type: "direct",
    role: "tenant",
    isStarred: true,
  },
  {
    id: "house-2",
    name: "Sunset Apartments - House Group",
    avatar: "/placeholder.svg?height=50&width=50",
    lastMessage: "Maria Santos: Maintenance will be here tomorrow at 10 AM",
    timestamp: "15m ago",
    unread: 1,
    online: true,
    type: "group",
    isStarred: false,
    participants: ["tenant1", "tenant2", "tenant3", "manager1"],
    houseName: "Sunset Apartments Unit 4B",
  },
  {
    id: "3",
    name: "Maria Santos",
    avatar: "/placeholder.svg?height=50&width=50",
    lastMessage: "The apartment is still available. Would you like to see it this weekend?",
    timestamp: "3h ago",
    unread: 0,
    online: true,
    type: "direct",
    role: "manager",
    isStarred: false,
  },
  {
    id: "house-4",
    name: "Downtown Loft - House Group",
    avatar: "/placeholder.svg?height=50&width=50",
    lastMessage: "Alex Rodriguez: Thanks for organizing the house meeting!",
    timestamp: "1d ago",
    unread: 0,
    online: false,
    type: "group",
    isStarred: true,
    participants: ["tenant1", "tenant2", "agent1"],
    houseName: "Downtown Loft Unit 12A",
  },
]

const mockMessages: { [key: string]: Message[] } = {
  "1": [
    {
      id: "1",
      senderId: "other",
      senderName: "Sarah Chen",
      senderRole: "tenant",
      content: "Hi! I saw your roommate listing and I'm really interested!",
      timestamp: "10:30 AM",
      type: "text",
      readBy: ["me"],
    },
    {
      id: "2",
      senderId: "me",
      senderName: "You",
      senderRole: "tenant",
      content: "Great! Tell me a bit about yourself and what you're looking for.",
      timestamp: "10:32 AM",
      type: "text",
      readBy: ["other"],
    },
    {
      id: "3",
      senderId: "other",
      senderName: "Sarah Chen",
      senderRole: "tenant",
      content:
        "I'm a software engineer, very clean and respectful. I work from home mostly but I'm quiet. Looking for a place in Mission District with good transit access.",
      timestamp: "10:35 AM",
      type: "text",
      reactions: [{ emoji: "👍", users: ["me"] }],
      readBy: ["me"],
    },
    {
      id: "4",
      senderId: "me",
      senderName: "You",
      senderRole: "tenant",
      content: "That sounds perfect! When can we schedule a viewing?",
      timestamp: "10:37 AM",
      type: "text",
      readBy: [],
    },
  ],
  "house-2": [
    {
      id: "1",
      senderId: "manager1",
      senderName: "Maria Santos",
      senderRole: "manager",
      content:
        "Good morning everyone! Just a reminder that maintenance will be here tomorrow at 10 AM to fix the lobby door.",
      timestamp: "9:15 AM",
      type: "text",
      readBy: ["tenant1", "tenant2"],
    },
    {
      id: "2",
      senderId: "tenant1",
      senderName: "Alex Johnson",
      senderRole: "tenant",
      content: "Thanks for the heads up! Will they need access to individual units?",
      timestamp: "9:18 AM",
      type: "text",
      readBy: ["manager1", "tenant2"],
    },
    {
      id: "3",
      senderId: "manager1",
      senderName: "Maria Santos",
      senderRole: "manager",
      content: "No, just the lobby area. The work should be completed within 2 hours.",
      timestamp: "9:20 AM",
      type: "text",
      readBy: ["tenant1"],
    },
  ],
}

export function ChatsTab() {
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null)
  const [selectedHouseGroup, setSelectedHouseGroup] = useState<string | null>(null)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<Message[]>([])
  const [activeChannel, setActiveChannel] = useState("all")
  const [isTyping, setIsTyping] = useState(false)
  const [replyingTo, setReplyingTo] = useState<Message | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const isDesktop = useMediaQuery("(min-width: 1024px)")
  const { safeMode } = useSafeMode()

  const [filteredChats, setFilteredChats] = useState<Chat[]>([])

  useEffect(() => {
    let filtered = mockChats.filter((chat) => {
      const visible = SafetySystem.isUserSafe(chat.id, { safeMode, minScore: 50 })
      return visible
    })

    if (activeChannel === "unread") {
      filtered = filtered.filter((chat) => chat.unread > 0)
    } else if (activeChannel === "starred") {
      filtered = filtered.filter((chat) => chat.isStarred)
    }

    setFilteredChats(filtered)
  }, [safeMode, activeChannel])

  useEffect(() => {
    if (selectedChat) {
      setMessages(mockMessages[selectedChat.id] || [])
    }
  }, [selectedChat])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const sendMessage = () => {
    if (!message.trim() || !selectedChat) return
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: "me",
      senderName: "You",
      senderRole: "tenant",
      content: message,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      type: "text",
      replyTo: replyingTo?.id,
      readBy: [],
    }
    setMessages((prev) => [...prev, newMessage])
    setMessage("")
    setReplyingTo(null)
  }

  const toggleStar = (chatId: string) => {
    const updatedChats = mockChats.map((chat) => (chat.id === chatId ? { ...chat, isStarred: !chat.isStarred } : chat))
    setFilteredChats(
      updatedChats.filter((chat) => {
        const visible = SafetySystem.isUserSafe(chat.id, { safeMode, minScore: 50 })
        if (!visible) return false

        if (activeChannel === "unread") return chat.unread > 0
        if (activeChannel === "starred") return chat.isStarred
        return true
      }),
    )
  }

  const handleChatSelect = (chat: Chat) => {
    if (chat.type === "group" && chat.id.startsWith("house-")) {
      setSelectedHouseGroup(chat.id.replace("house-", ""))
      setSelectedChat(null)
    } else {
      setSelectedChat(chat)
      setSelectedHouseGroup(null)
    }
  }

  const ChatWindow = ({ chat }: { chat: Chat }) => (
    <div className="h-full flex flex-col bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
      <div className="sticky top-0 z-10 px-6 py-4 border-b border-gray-200/60 dark:border-gray-700/60 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-sm">
        <div className="flex items-center">
          {!isDesktop && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedChat(null)}
              className="mr-3 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
            >
              <ArrowLeft size={20} />
            </Button>
          )}

          <div className="relative mr-4">
            <div className="relative">
              <img
                src={chat.avatar || "/placeholder.svg"}
                alt={chat.name}
                className="w-12 h-12 rounded-full ring-2 ring-white dark:ring-gray-800 shadow-md"
              />
              {chat.online && (
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-gradient-to-r from-green-400 to-green-500 border-2 border-white dark:border-gray-900 rounded-full shadow-sm" />
              )}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-1">
              <h3 className="font-bold text-lg text-gray-900 dark:text-white truncate">{chat.name}</h3>
              {chat.role && (
                <Badge
                  variant="secondary"
                  className="text-xs font-medium bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 border-0"
                >
                  {chat.role === "manager" ? "Manager" : chat.role === "agent" ? "Agent" : "Tenant"}
                </Badge>
              )}
              {chat.type === "group" && (
                <Badge
                  variant="outline"
                  className="text-xs font-medium border-purple-200 dark:border-purple-700 text-purple-600 dark:text-purple-400"
                >
                  <Users size={12} className="mr-1" />
                  House Group
                </Badge>
              )}
            </div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {chat.type === "group"
                ? `${chat.participants?.length || 0} participants`
                : chat.online
                  ? "Active now"
                  : "Last seen recently"}
            </p>
          </div>

          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => toggleStar(chat.id)}
              className="hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
            >
              {chat.isStarred ? (
                <Star size={18} className="fill-yellow-400 text-yellow-400" />
              ) : (
                <StarOff size={18} className="text-gray-500" />
              )}
            </Button>
            {chat.type === "direct" && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
                >
                  <Phone size={18} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
                >
                  <Video size={18} />
                </Button>
              </>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
            >
              <MoreVertical size={18} />
            </Button>
          </div>
        </div>
      </div>

      {replyingTo && (
        <div className="px-6 py-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-b border-purple-200/50 dark:border-purple-700/50">
          <div className="flex items-center justify-between">
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-1">
                Replying to {replyingTo.senderName}
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300 truncate">{replyingTo.content}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setReplyingTo(null)}
              className="ml-3 hover:bg-purple-200 dark:hover:bg-purple-800 transition-colors"
            >
              ×
            </Button>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6 min-h-0 scrollbar-thin scrollbar-thumb-purple-200 dark:scrollbar-thumb-purple-800">
        {messages.map((msg, index) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={`flex ${msg.senderId === "me" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[75%] group`}>
              {chat.type === "group" && msg.senderId !== "me" && (
                <div className="flex items-center gap-2 mb-2 ml-1">
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{msg.senderName}</span>
                  <Badge
                    variant="secondary"
                    className="text-xs bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 border-0"
                  >
                    {msg.senderRole === "manager" ? "Manager" : msg.senderRole === "agent" ? "Agent" : "Tenant"}
                  </Badge>
                </div>
              )}

              {msg.replyTo && (
                <div className="text-xs text-purple-600 dark:text-purple-400 mb-2 ml-1 pl-3 border-l-2 border-purple-300 dark:border-purple-600 bg-purple-50/50 dark:bg-purple-900/20 rounded-r-lg py-1">
                  Replying to previous message
                </div>
              )}

              <div
                className={`${
                  msg.senderId === "me"
                    ? "bg-gradient-to-br from-purple-500 via-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25"
                    : "bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm"
                } rounded-2xl px-4 py-3 relative transition-all duration-200 hover:shadow-md`}
                onDoubleClick={() => !isDesktop && setReplyingTo(msg)}
              >
                <p className="text-sm leading-relaxed">{msg.content}</p>

                {msg.reactions && msg.reactions.length > 0 && (
                  <div className="flex gap-1 mt-3">
                    {msg.reactions.map((reaction, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-white/20 dark:bg-gray-700/50 rounded-full px-2 py-1 backdrop-blur-sm"
                      >
                        {reaction.emoji} {reaction.users.length}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between mt-2">
                  <p
                    className={`text-xs ${msg.senderId === "me" ? "text-white/80" : "text-gray-500 dark:text-gray-400"}`}
                  >
                    {msg.timestamp}
                  </p>

                  {msg.senderId === "me" && (
                    <div className="flex items-center gap-1">
                      {msg.readBy && msg.readBy.length > 0 ? (
                        <Eye size={12} className="text-white/80" />
                      ) : (
                        <EyeOff size={12} className="text-white/60" />
                      )}
                    </div>
                  )}
                </div>

                {!isDesktop && (
                  <div className="absolute -right-16 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-200">
                    <div className="flex flex-col gap-1 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 hover:bg-purple-100 dark:hover:bg-purple-900/30"
                        onClick={() => setReplyingTo(msg)}
                      >
                        <Reply size={14} />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 hover:bg-purple-100 dark:hover:bg-purple-900/30"
                      >
                        <Smile size={14} />
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex justify-start"
          >
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl px-4 py-3 shadow-sm">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="sticky bottom-0 p-6 border-t border-gray-200/60 dark:border-gray-700/60 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="icon"
            className="flex-shrink-0 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
          >
            <Paperclip size={20} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="flex-shrink-0 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
          >
            <ImageIcon size={20} />
          </Button>
          <div className="flex-1 relative">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
              className="pr-12 bg-gray-100/80 dark:bg-gray-800/80 border-0 rounded-full h-12 text-sm placeholder:text-gray-500 focus:bg-white dark:focus:bg-gray-800 transition-colors backdrop-blur-sm"
            />
          </div>
          <Button
            onClick={sendMessage}
            disabled={!message.trim()}
            className="rounded-full w-12 h-12 p-0 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
          >
            <Send size={18} />
          </Button>
        </div>
      </div>
    </div>
  )

  const ChatList = () => (
    <div className="h-full flex flex-col bg-gradient-to-br from-white to-gray-50/30 dark:from-gray-900 dark:to-gray-800/30">
      <div className="sticky top-0 z-10 p-6 border-b border-gray-200/60 dark:border-gray-700/60 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Messages
          </h2>
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
          >
            <Search size={20} />
          </Button>
        </div>

        <Tabs value={activeChannel} onValueChange={setActiveChannel} className="mb-4">
          <TabsList className="grid w-full grid-cols-3 bg-gray-100/80 dark:bg-gray-800/80 backdrop-blur-sm">
            <TabsTrigger
              value="all"
              className="text-sm font-medium data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700"
            >
              All
            </TabsTrigger>
            <TabsTrigger
              value="unread"
              className="text-sm font-medium data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700"
            >
              Unread
            </TabsTrigger>
            <TabsTrigger
              value="starred"
              className="text-sm font-medium data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700"
            >
              Starred
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {filteredChats.filter((chat) => chat.unread > 0).length} unread conversations
          </p>
          <Badge
            variant="secondary"
            className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 text-purple-700 dark:text-purple-300 border-0"
          >
            {filteredChats.length} total
          </Badge>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0 scrollbar-thin scrollbar-thumb-purple-200 dark:scrollbar-thumb-purple-800">
        <AnimatePresence>
          {filteredChats.map((chat, index) => (
            <motion.div
              key={chat.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handleChatSelect(chat)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`mx-3 my-2 p-4 rounded-xl cursor-pointer transition-all duration-200 hover:shadow-md ${
                selectedChat?.id === chat.id && isDesktop
                  ? "bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 shadow-md"
                  : "bg-white/60 dark:bg-gray-800/60 hover:bg-white dark:hover:bg-gray-800 backdrop-blur-sm"
              }`}
            >
              <div className="flex items-center">
                <div className="relative mr-4">
                  <div className="relative">
                    <img
                      src={chat.avatar || "/placeholder.svg"}
                      alt={chat.name}
                      className="w-14 h-14 rounded-full ring-2 ring-white dark:ring-gray-700 shadow-sm"
                    />
                    {chat.online && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-r from-green-400 to-green-500 border-2 border-white dark:border-gray-900 rounded-full shadow-sm" />
                    )}
                    {chat.type === "group" && (
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-600 border-2 border-white dark:border-gray-800 rounded-full flex items-center justify-center shadow-sm">
                        <Users size={12} className="text-white" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2 min-w-0">
                      <h3 className="font-bold text-gray-900 dark:text-white truncate">{chat.name}</h3>
                      {chat.isStarred && <Star size={14} className="fill-yellow-400 text-yellow-400 flex-shrink-0" />}
                      {chat.type === "group" && (
                        <Badge
                          variant="outline"
                          className="text-xs border-purple-200 dark:border-purple-700 text-purple-600 dark:text-purple-400"
                        >
                          Group
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 flex-shrink-0">
                      {chat.unread > 0 && (
                        <Badge className="bg-gradient-to-r from-purple-500 to-pink-600 text-white text-xs px-2 py-1 rounded-full shadow-sm">
                          {chat.unread}
                        </Badge>
                      )}
                      <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{chat.timestamp}</span>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate font-medium leading-relaxed">
                    {chat.lastMessage}
                  </p>

                  {chat.houseName && (
                    <p className="text-xs text-purple-600 dark:text-purple-400 truncate mt-1 font-medium">
                      {chat.houseName}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )

  if (isDesktop) {
    return (
      <div className="h-full flex bg-gray-50/30 dark:bg-gray-900/30">
        <div className="w-1/3 lg:w-2/5 border-r border-gray-200/60 dark:border-gray-700/60 flex flex-col min-h-0">
          <ChatList />
        </div>
        <div className="flex-1 flex flex-col min-h-0">
          {selectedHouseGroup ? (
            <HouseGroupChat propertyId={selectedHouseGroup} onBack={() => setSelectedHouseGroup(null)} />
          ) : selectedChat ? (
            <ChatWindow chat={selectedChat} />
          ) : (
            <div className="h-full flex items-center justify-center bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Send size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Select a chat to start messaging
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm">
                  Choose a conversation from the sidebar to begin chatting with tenants, managers, or house groups
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    )
  }

  return selectedHouseGroup ? (
    <HouseGroupChat propertyId={selectedHouseGroup} onBack={() => setSelectedHouseGroup(null)} />
  ) : selectedChat ? (
    <ChatWindow chat={selectedChat} />
  ) : (
    <ChatList />
  )
}
