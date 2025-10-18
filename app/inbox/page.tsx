"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Search,
  Star,
  Send,
  FileText,
  Trash2,
  Archive,
  AlertCircle,
  InboxIcon,
  Plus,
  ChevronLeft,
  ChevronRight,
  Reply,
  Forward,
  MoreVertical,
  X,
  Paperclip,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

const initialEmails = [
  {
    id: 1,
    sender: "John Jalal",
    senderEmail: "john.jalal@company.com",
    subject: "Our Revamp of Commerce program in AIESEC accredited.",
    preview: "It is a long established fact that a reader will be distracted by the readable content of a...",
    body: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.",
    time: "8:38 AM",
    date: "2024-03-15",
    starred: true,
    read: false,
    label: "Primary",
    labelColor: "emerald",
    avatar: "/diverse-user-avatars.png",
  },
  {
    id: 2,
    sender: "Minerva Barnett",
    senderEmail: "minerva.b@marketing.com",
    subject: "Get Best Advertiser In Your Side Pocket",
    preview: "There are many variations of passages of Lorem Ipsum available, but the majority have...",
    body: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
    time: "8:13 AM",
    date: "2024-03-15",
    starred: false,
    read: true,
    label: "Work",
    labelColor: "orange",
    avatar: "/diverse-user-avatars.png",
  },
  {
    id: 3,
    sender: "Peter Lewis",
    senderEmail: "peter.lewis@travel.com",
    subject: "Vacation Home Rental Success",
    preview: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece...",
    body: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.",
    time: "7:52 PM",
    date: "2024-03-14",
    starred: false,
    read: false,
    label: "Friends",
    labelColor: "purple",
    avatar: "/diverse-user-avatars.png",
  },
  {
    id: 4,
    sender: "Anthony Briggs",
    senderEmail: "anthony@classified.com",
    subject: "Free Classified Using Them To Promote Your Stuff Online",
    preview: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an...",
    body: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
    time: "7:52 PM",
    date: "2024-03-14",
    starred: false,
    read: true,
    label: "Social",
    labelColor: "emerald",
    avatar: "/diverse-user-avatars.png",
  },
]

const allEmails = [
  ...initialEmails,
  ...Array.from({ length: 16 }, (_, i) => ({
    id: i + 5,
    sender: `User ${i + 5}`,
    senderEmail: `user${i + 5}@example.com`,
    subject: `Email Subject ${i + 5}`,
    preview: "This is a preview of the email content...",
    body: "This is the full body of the email message.",
    time: "Yesterday",
    date: "2024-03-13",
    starred: false,
    read: Math.random() > 0.5,
    label: ["Primary", "Work", "Friends", "Social"][Math.floor(Math.random() * 4)],
    labelColor: ["emerald", "orange", "purple", "emerald"][Math.floor(Math.random() * 4)],
    avatar: "/diverse-user-avatars.png",
  })),
]

const labels = [
  { name: "Primary", count: 1253, color: "emerald" },
  { name: "Social", count: 246, color: "emerald" },
  { name: "Work", count: 24932, color: "orange" },
  { name: "Friends", count: 9, color: "purple" },
]

export default function InboxPage() {
  const [emails, setEmails] = useState(allEmails)
  const [selectedEmail, setSelectedEmail] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState("inbox")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedEmails, setSelectedEmails] = useState<number[]>([])
  const [showCompose, setShowCompose] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const { toast } = useToast()
  const itemsPerPage = 10

  const getFilteredEmailsByTab = () => {
    switch (activeTab) {
      case "starred":
        return emails.filter((e) => e.starred)
      case "sent":
        return [] // Placeholder for sent emails
      case "draft":
        return [] // Placeholder for draft emails
      case "spam":
        return [] // Placeholder for spam emails
      case "important":
        return emails.filter((e) => e.label === "Work")
      case "bin":
        return [] // Placeholder for deleted emails
      default:
        return emails
    }
  }

  const tabEmails = getFilteredEmailsByTab()

  const filteredEmails = tabEmails.filter((email) => {
    const matchesSearch =
      email.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.subject.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesSearch
  })

  const totalPages = Math.ceil(filteredEmails.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentEmails = filteredEmails.slice(startIndex, endIndex)

  const selectedEmailData = emails.find((e) => e.id === selectedEmail)

  const handleToggleStar = (id: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setEmails(emails.map((email) => (email.id === id ? { ...email, starred: !email.starred } : email)))
    toast({
      title: emails.find((e) => e.id === id)?.starred ? "Removed from starred" : "Added to starred",
    })
  }

  const handleToggleSelect = (id: number) => {
    setSelectedEmails((prev) => (prev.includes(id) ? prev.filter((eid) => eid !== id) : [...prev, id]))
  }

  const handleSelectAll = () => {
    if (selectedEmails.length === currentEmails.length) {
      setSelectedEmails([])
    } else {
      setSelectedEmails(currentEmails.map((e) => e.id))
    }
  }

  const handleDeleteSelected = () => {
    setEmails(emails.filter((e) => !selectedEmails.includes(e.id)))
    setSelectedEmails([])
    toast({
      title: "Emails deleted",
      description: `${selectedEmails.length} email(s) moved to bin`,
    })
  }

  const handleMarkAsRead = () => {
    setEmails(emails.map((email) => (selectedEmails.includes(email.id) ? { ...email, read: true } : email)))
    setSelectedEmails([])
    toast({
      title: "Marked as read",
    })
  }

  const handleOpenEmail = (id: number) => {
    setSelectedEmail(id)
    setEmails(emails.map((email) => (email.id === id ? { ...email, read: true } : email)))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Inbox</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        {/* Sidebar */}
        <Card className="bg-card border-border h-fit">
          <CardContent className="p-4 space-y-4">
            {/* Compose Button */}
            <Button className="w-full bg-primary hover:bg-primary/90 gap-2" onClick={() => setShowCompose(true)}>
              <Plus className="h-4 w-4" />
              Compose
            </Button>

            {/* My Email Section */}
            <div className="space-y-1">
              <h3 className="text-sm font-semibold mb-2">My Email</h3>
              <button
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  activeTab === "inbox" ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                )}
                onClick={() => {
                  setActiveTab("inbox")
                  setCurrentPage(1)
                }}
              >
                <InboxIcon className="h-4 w-4" />
                <span>Inbox</span>
                <span className="ml-auto text-xs">{emails.filter((e) => !e.read).length}</span>
              </button>
              <button
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  activeTab === "starred" ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                )}
                onClick={() => {
                  setActiveTab("starred")
                  setCurrentPage(1)
                }}
              >
                <Star className="h-4 w-4" />
                <span>Starred</span>
                <span className="ml-auto text-xs">{emails.filter((e) => e.starred).length}</span>
              </button>
              <button
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  activeTab === "sent" ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                )}
                onClick={() => {
                  setActiveTab("sent")
                  setCurrentPage(1)
                }}
              >
                <Send className="h-4 w-4" />
                <span>Sent</span>
                <span className="ml-auto text-xs">24932</span>
              </button>
              <button
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  activeTab === "draft" ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                )}
                onClick={() => {
                  setActiveTab("draft")
                  setCurrentPage(1)
                }}
              >
                <FileText className="h-4 w-4" />
                <span>Draft</span>
                <span className="ml-auto text-xs">9</span>
              </button>
              <button
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  activeTab === "spam" ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                )}
                onClick={() => {
                  setActiveTab("spam")
                  setCurrentPage(1)
                }}
              >
                <AlertCircle className="h-4 w-4" />
                <span>Spam</span>
                <span className="ml-auto text-xs">14</span>
              </button>
              <button
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  activeTab === "important" ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                )}
                onClick={() => {
                  setActiveTab("important")
                  setCurrentPage(1)
                }}
              >
                <Archive className="h-4 w-4" />
                <span>Important</span>
                <span className="ml-auto text-xs">{emails.filter((e) => e.label === "Work").length}</span>
              </button>
              <button
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  activeTab === "bin" ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                )}
                onClick={() => {
                  setActiveTab("bin")
                  setCurrentPage(1)
                }}
              >
                <Trash2 className="h-4 w-4" />
                <span>Bin</span>
                <span className="ml-auto text-xs">9</span>
              </button>
            </div>

            {/* Labels */}
            <div className="space-y-1">
              <h3 className="text-sm font-semibold mb-2">Label</h3>
              {labels.map((label) => (
                <button
                  key={label.name}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-muted transition-colors"
                >
                  <div
                    className={cn("h-2 w-2 rounded-full", {
                      "bg-emerald-400": label.color === "emerald",
                      "bg-orange-400": label.color === "orange",
                      "bg-purple-400": label.color === "purple",
                    })}
                  />
                  <span>{label.name}</span>
                  <span className="ml-auto text-xs">{label.count}</span>
                </button>
              ))}
              <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-primary hover:bg-muted transition-colors">
                <Plus className="h-4 w-4" />
                <span>Create New Label</span>
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Email List or Detail View */}
        {selectedEmail && selectedEmailData ? (
          <Card className="bg-card border-border">
            <CardContent className="p-0">
              {/* Email Header */}
              <div className="border-b border-border p-4">
                <div className="flex items-center justify-between mb-4">
                  <Button variant="ghost" size="sm" onClick={() => setSelectedEmail(null)}>
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Back to Inbox
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="icon">
                      <Archive className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <h2 className="text-2xl font-bold mb-4">{selectedEmailData.subject}</h2>
                <div className="flex items-center gap-3">
                  <img
                    src={selectedEmailData.avatar || "/placeholder.svg"}
                    alt={selectedEmailData.sender}
                    className="h-10 w-10 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{selectedEmailData.sender}</span>
                      <Badge
                        variant="secondary"
                        className={cn("text-xs", {
                          "bg-emerald-500/10 text-emerald-400": selectedEmailData.labelColor === "emerald",
                          "bg-orange-500/10 text-orange-400": selectedEmailData.labelColor === "orange",
                          "bg-purple-500/10 text-purple-400": selectedEmailData.labelColor === "purple",
                        })}
                      >
                        {selectedEmailData.label}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{selectedEmailData.senderEmail}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{selectedEmailData.time}</span>
                </div>
              </div>

              {/* Email Body */}
              <div className="p-6">
                <p className="text-foreground leading-relaxed">{selectedEmailData.body}</p>
              </div>

              {/* Action Buttons */}
              <div className="border-t border-border p-4 flex gap-2">
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Reply className="h-4 w-4" />
                  Reply
                </Button>
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Forward className="h-4 w-4" />
                  Forward
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="bg-card border-border">
            <CardContent className="p-0">
              {/* Search Bar */}
              <div className="border-b border-border p-4">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search mail"
                      className="pl-9 bg-background"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value)
                        setCurrentPage(1)
                      }}
                    />
                  </div>
                  {selectedEmails.length > 0 && (
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={handleMarkAsRead}>
                        Mark as Read
                      </Button>
                      <Button variant="outline" size="sm" onClick={handleDeleteSelected}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>

              {/* Bulk Actions */}
              {currentEmails.length > 0 && (
                <div className="border-b border-border px-4 py-2 flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedEmails.length === currentEmails.length}
                    onChange={handleSelectAll}
                  />
                  <span className="text-sm text-muted-foreground">
                    {selectedEmails.length > 0 ? `${selectedEmails.length} selected` : "Select all"}
                  </span>
                </div>
              )}

              {/* Email List */}
              <div className="divide-y divide-border">
                {currentEmails.map((email) => (
                  <div
                    key={email.id}
                    className={cn(
                      "flex items-start gap-4 p-4 hover:bg-muted/50 cursor-pointer transition-colors",
                      !email.read && "bg-muted/30",
                    )}
                    onClick={() => handleOpenEmail(email.id)}
                  >
                    <input
                      type="checkbox"
                      className="mt-1"
                      checked={selectedEmails.includes(email.id)}
                      onChange={(e) => {
                        e.stopPropagation()
                        handleToggleSelect(email.id)
                      }}
                    />
                    <button className="mt-1" onClick={(e) => handleToggleStar(email.id, e)}>
                      <Star
                        className={cn(
                          "h-4 w-4",
                          email.starred ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground",
                        )}
                      />
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={cn("text-sm", !email.read && "font-bold")}>{email.sender}</span>
                        <Badge
                          variant="secondary"
                          className={cn("text-xs", {
                            "bg-emerald-500/10 text-emerald-400": email.labelColor === "emerald",
                            "bg-orange-500/10 text-orange-400": email.labelColor === "orange",
                            "bg-purple-500/10 text-purple-400": email.labelColor === "purple",
                          })}
                        >
                          {email.label}
                        </Badge>
                        {!email.read && (
                          <Badge variant="secondary" className="bg-primary/10 text-primary text-xs">
                            New
                          </Badge>
                        )}
                      </div>
                      <p className={cn("text-sm mb-1", !email.read ? "font-semibold" : "font-medium")}>
                        {email.subject}
                      </p>
                      <p className="text-sm text-muted-foreground truncate">{email.preview}</p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{email.time}</span>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="border-t border-border p-4 flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Showing {startIndex + 1}-{Math.min(endIndex, filteredEmails.length)} of {filteredEmails.length}
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-transparent"
                    onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                  >
                    <ChevronLeft className="h-4 w-4 mr-1" />
                    Previous
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-transparent"
                    onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Compose Modal */}
      {showCompose && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="bg-card border-border w-full max-w-2xl">
            <CardContent className="p-0">
              <div className="flex items-center justify-between border-b border-border p-4">
                <h3 className="font-semibold">New Message</h3>
                <Button variant="ghost" size="icon" onClick={() => setShowCompose(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="p-4 space-y-4">
                <Input placeholder="To" />
                <Input placeholder="Subject" />
                <Textarea placeholder="Write your message..." rows={10} />
                <div className="flex items-center justify-between">
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Paperclip className="h-4 w-4" />
                    Attach
                  </Button>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setShowCompose(false)}>
                      Cancel
                    </Button>
                    <Button
                      className="bg-primary hover:bg-primary/90"
                      onClick={() => {
                        setShowCompose(false)
                        toast({
                          title: "Email sent",
                          description: "Your message has been sent successfully.",
                        })
                      }}
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Send
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
