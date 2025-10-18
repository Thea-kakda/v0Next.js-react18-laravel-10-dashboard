"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { useToast } from "@/hooks/use-toast"

const events = [
  {
    id: 1,
    title: "Design Conference",
    date: "Today 09:15 AM",
    location: "32 Doane Street, New York, NY 10013",
    attendees: ["/team-1.png", "/team-2.png", "/team-3.png"],
    color: "primary",
  },
  {
    id: 2,
    title: "Weekend Festival",
    date: "04 October 2019 at 9:30 AM",
    location: "32 Doane Street, New York, NY 10013",
    attendees: ["/team-4.png", "/team-5.png"],
    color: "purple",
  },
  {
    id: 3,
    title: "Glastonbury Festival",
    date: "20-22 October 2019 at 4:00 PM",
    location: "32 Doane Street, New York, NY 10013",
    attendees: ["/team-6.png", "/team-7.png"],
    color: "orange",
  },
  {
    id: 4,
    title: "Ultra Europe 2019",
    date: "25 October 2019 at 10:00 PM",
    location: "32 Doane Street, New York, NY 10013",
    attendees: ["/team-1.png", "/team-2.png", "/team-3.png"],
    color: "emerald",
  },
]

const daysOfWeek = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]
const calendarDays = [
  { day: 30, isCurrentMonth: false },
  { day: 1, isCurrentMonth: true },
  { day: 2, isCurrentMonth: true },
  { day: 3, isCurrentMonth: true },
  { day: 4, isCurrentMonth: true },
  { day: 5, isCurrentMonth: true },
  { day: 6, isCurrentMonth: true },
  { day: 7, isCurrentMonth: true },
  { day: 8, isCurrentMonth: true },
  { day: 9, isCurrentMonth: true, hasEvent: true, eventColor: "primary" },
  { day: 10, isCurrentMonth: true, hasEvent: true, eventColor: "purple" },
  { day: 11, isCurrentMonth: true },
  { day: 12, isCurrentMonth: true },
  { day: 13, isCurrentMonth: true },
  { day: 14, isCurrentMonth: true },
  { day: 15, isCurrentMonth: true },
  { day: 16, isCurrentMonth: true },
  { day: 17, isCurrentMonth: true },
  { day: 18, isCurrentMonth: true },
  { day: 19, isCurrentMonth: true },
  { day: 20, isCurrentMonth: true, hasEvent: true, eventColor: "orange" },
  { day: 21, isCurrentMonth: true },
  { day: 22, isCurrentMonth: true },
  { day: 23, isCurrentMonth: true },
  { day: 24, isCurrentMonth: true },
  { day: 25, isCurrentMonth: true, hasEvent: true, eventColor: "emerald" },
  { day: 26, isCurrentMonth: true },
  { day: 27, isCurrentMonth: true },
  { day: 28, isCurrentMonth: true },
  { day: 29, isCurrentMonth: true },
  { day: 30, isCurrentMonth: true },
  { day: 31, isCurrentMonth: true },
  { day: 1, isCurrentMonth: false },
  { day: 2, isCurrentMonth: false },
  { day: 3, isCurrentMonth: false },
]

export default function CalendarPage() {
  const [selectedView, setSelectedView] = useState("Month")
  const [isAddEventOpen, setIsAddEventOpen] = useState(false)
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    description: "",
    color: "primary",
  })
  const { toast } = useToast()

  const handleAddEvent = () => {
    if (!newEvent.title || !newEvent.date || !newEvent.time) {
      toast({
        title: "Missing information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Event created",
      description: `${newEvent.title} has been added to your calendar.`,
    })

    setIsAddEventOpen(false)
    setNewEvent({
      title: "",
      date: "",
      time: "",
      location: "",
      description: "",
      color: "primary",
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Calendar</h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Calendar */}
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <Button className="bg-primary hover:bg-primary/90" onClick={() => setIsAddEventOpen(true)}>
                  Add New Event
                </Button>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <h2 className="text-xl font-semibold">October 2019</h2>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="bg-transparent">
                  Today
                </Button>
                <div className="flex rounded-lg border border-border overflow-hidden">
                  {["Day", "Week", "Month"].map((view) => (
                    <button
                      key={view}
                      onClick={() => setSelectedView(view)}
                      className={cn(
                        "px-4 py-1.5 text-sm transition-colors",
                        selectedView === view ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                      )}
                    >
                      {view}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="space-y-2">
              {/* Days of Week */}
              <div className="grid grid-cols-7 gap-2">
                {daysOfWeek.map((day) => (
                  <div key={day} className="text-center text-xs font-medium text-muted-foreground py-2">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Days */}
              <div className="grid grid-cols-7 gap-2">
                {calendarDays.map((day, index) => (
                  <div
                    key={index}
                    className={cn(
                      "aspect-square flex flex-col items-center justify-center rounded-lg border border-border relative",
                      !day.isCurrentMonth && "text-muted-foreground opacity-50",
                      day.hasEvent && "bg-muted/50",
                    )}
                  >
                    <span className="text-sm">{day.day}</span>
                    {day.hasEvent && (
                      <div
                        className={cn("absolute bottom-1 h-1 w-1 rounded-full", {
                          "bg-primary": day.eventColor === "primary",
                          "bg-purple-400": day.eventColor === "purple",
                          "bg-orange-400": day.eventColor === "orange",
                          "bg-emerald-400": day.eventColor === "emerald",
                        })}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Events Sidebar */}
        <div className="space-y-4">
          <Card className="bg-primary text-primary-foreground border-0">
            <CardContent className="p-4">
              <p className="text-sm mb-1">You are going to</p>
              <h3 className="text-lg font-semibold mb-3">Design Conference</h3>
              <p className="text-sm mb-4">Today 09:15 AM</p>
              <p className="text-sm mb-4">32 Doane Street, New York, NY 10013</p>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["/team-1.png", "/team-2.png", "/team-3.png"].map((img, i) => (
                    <img
                      key={i}
                      src={img || "/placeholder.svg"}
                      alt=""
                      className="h-8 w-8 rounded-full border-2 border-primary"
                    />
                  ))}
                  <div className="h-8 w-8 rounded-full bg-primary-foreground/20 border-2 border-primary flex items-center justify-center text-xs">
                    +2
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {events.slice(1).map((event) => (
            <Card key={event.id} className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div
                    className={cn("h-10 w-1 rounded-full", {
                      "bg-purple-400": event.color === "purple",
                      "bg-orange-400": event.color === "orange",
                      "bg-emerald-400": event.color === "emerald",
                    })}
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{event.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{event.date}</p>
                    <p className="text-xs text-muted-foreground mb-3">{event.location}</p>
                    <div className="flex -space-x-2">
                      {event.attendees.map((img, i) => (
                        <img
                          key={i}
                          src={img || "/placeholder.svg"}
                          alt=""
                          className="h-6 w-6 rounded-full border-2 border-card"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          <Button variant="outline" className="w-full bg-transparent">
            See More
          </Button>
        </div>
      </div>

      {/* Add New Event Dialog */}
      <Dialog open={isAddEventOpen} onOpenChange={setIsAddEventOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Event</DialogTitle>
            <DialogDescription>Create a new calendar event with details.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Event Title *</Label>
              <Input
                id="title"
                placeholder="Enter event title"
                value={newEvent.title}
                onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="date">Date *</Label>
                <Input
                  id="date"
                  type="date"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="time">Time *</Label>
                <Input
                  id="time"
                  type="time"
                  value={newEvent.time}
                  onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="Enter event location"
                value={newEvent.location}
                onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Enter event description"
                value={newEvent.description}
                onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                rows={3}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="color">Event Color</Label>
              <select
                id="color"
                value={newEvent.color}
                onChange={(e) => setNewEvent({ ...newEvent, color: e.target.value })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="primary">Blue</option>
                <option value="purple">Purple</option>
                <option value="orange">Orange</option>
                <option value="emerald">Green</option>
              </select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddEventOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddEvent}>Create Event</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
