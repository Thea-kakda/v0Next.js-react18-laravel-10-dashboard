"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Star, Send, FileText, Trash2, Archive, AlertCircle, InboxIcon, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

const emails = [
  {
    id: 1,
    sender: "John Jalal",
    subject: "Our Revamp of Commerce program in AIESEC accredited.",
    preview: "It is a long established fact that a reader will be distracted by the readable content of a...",
    time: "8:38 AM",
    starred: true,
    label: "Primary",
    labelColor: "emerald",
  },
  {
    id: 2,
    sender: "Minerva Barnett",
    subject: "Get Best Advertiser In Your Side Pocket",
    preview: "There are many variations of passages of Lorem Ipsum available, but the majority have...",
    time: "8:13 AM",
    starred: false,
    label: "Work",
    labelColor: "orange",
  },
  {
    id: 3,
    sender: "Peter Lewis",
    subject: "Vacation Home Rental Success",
    preview: "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece...",
    time: "7:52 PM",
    starred: false,
    label: "Friends",
    labelColor: "purple",
  },
  {
    id: 4,
    sender: "Anthony Briggs",
    subject: "Free Classified Using Them To Promote Your Stuff Online",
    preview: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an...",
    time: "7:52 PM",
    starred: false,
    label: "Social",
    labelColor: "emerald",
  },
]

const labels = [
  { name: "Primary", count: 1253, color: "emerald" },
  { name: "Social", count: 246, color: "emerald" },
  { name: "Work", count: 24932, color: "orange" },
  { name: "Friends", count: 9, color: "purple" },
]

export default function InboxPage() {
  const [selectedEmail, setSelectedEmail] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState("compose")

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
            <Button className="w-full bg-primary hover:bg-primary/90 gap-2">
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
                onClick={() => setActiveTab("inbox")}
              >
                <InboxIcon className="h-4 w-4" />
                <span>Inbox</span>
                <span className="ml-auto text-xs">1253</span>
              </button>
              <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-muted transition-colors">
                <Star className="h-4 w-4" />
                <span>Starred</span>
                <span className="ml-auto text-xs">316</span>
              </button>
              <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-muted transition-colors">
                <Send className="h-4 w-4" />
                <span>Sent</span>
                <span className="ml-auto text-xs">24932</span>
              </button>
              <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-muted transition-colors">
                <FileText className="h-4 w-4" />
                <span>Draft</span>
                <span className="ml-auto text-xs">9</span>
              </button>
              <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-muted transition-colors">
                <AlertCircle className="h-4 w-4" />
                <span>Spam</span>
                <span className="ml-auto text-xs">14</span>
              </button>
              <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-muted transition-colors">
                <Archive className="h-4 w-4" />
                <span>Important</span>
                <span className="ml-auto text-xs">18</span>
              </button>
              <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm hover:bg-muted transition-colors">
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

        {/* Email List */}
        <Card className="bg-card border-border">
          <CardContent className="p-0">
            {/* Search Bar */}
            <div className="border-b border-border p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search mail" className="pl-9 bg-background" />
              </div>
            </div>

            {/* Email List */}
            <div className="divide-y divide-border">
              {emails.map((email) => (
                <div
                  key={email.id}
                  className="flex items-start gap-4 p-4 hover:bg-muted/50 cursor-pointer transition-colors"
                  onClick={() => setSelectedEmail(email.id)}
                >
                  <input type="checkbox" className="mt-1" />
                  <button className="mt-1">
                    <Star
                      className={cn(
                        "h-4 w-4",
                        email.starred ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground",
                      )}
                    />
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-sm">{email.sender}</span>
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
                    </div>
                    <p className="text-sm font-medium mb-1">{email.subject}</p>
                    <p className="text-sm text-muted-foreground truncate">{email.preview}</p>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{email.time}</span>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="border-t border-border p-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Showing 1-12 of 1253</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="bg-transparent">
                  Previous
                </Button>
                <Button variant="outline" size="sm" className="bg-transparent">
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
