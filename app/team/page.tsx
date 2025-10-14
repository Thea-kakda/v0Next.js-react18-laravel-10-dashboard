"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Camera, UserIcon } from "lucide-react"

export default function TeamPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Add Team Member</h1>
        <Button className="bg-primary hover:bg-primary/90">Add New Member</Button>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <form className="space-y-6">
            {/* Upload Photo */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center">
                  <UserIcon className="h-12 w-12 text-muted-foreground" />
                </div>
                <button
                  type="button"
                  className="absolute bottom-0 right-0 rounded-full bg-primary p-2 text-primary-foreground hover:bg-primary/90"
                >
                  <Camera className="h-4 w-4" />
                </button>
                <p className="mt-2 text-center text-sm text-muted-foreground">Upload Photo</p>
              </div>
            </div>

            {/* Name Fields */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" placeholder="Enter your first name" className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" placeholder="Enter your last name" className="bg-background" />
              </div>
            </div>

            {/* Email and Phone */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="email">Your email</Label>
                <Input id="email" type="email" placeholder="Enter your email" className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="Enter your phone number" className="bg-background" />
              </div>
            </div>

            {/* Position and Gender */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="position">Position</Label>
                <Input id="position" placeholder="CEO" className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <select
                  id="gender"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button type="submit" className="bg-primary hover:bg-primary/90 px-8">
                Add Now
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Team Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { name: "Jason Price", role: "Admin", email: "john.doe@example.com", image: "/team-1.png" },
          { name: "Bobbie Shea", role: "CEO", email: "alice.wong@example.com", image: "/team-2.png" },
          { name: "Garrett Sims", role: "CTO", email: "mark.johnson@example.com", image: "/team-3.png" },
          { name: "Harriet Payne", role: "Lead", email: "lisa.anderson@example.com", image: "/team-4.png" },
          { name: "Olivia Reece", role: "Strategist", email: "kevin.martinez@example.com", image: "/team-5.png" },
          { name: "Bertha Valdez", role: "CEO", email: "laura.garcia@example.com", image: "/team-6.png" },
          { name: "Harriet Payne", role: "Digital Marketer", email: "robert.wilson@example.com", image: "/team-7.png" },
          { name: "George Bryant", role: "Social Media", email: "jennifer.brown@example.com", image: "/team-8.png" },
        ].map((member, index) => (
          <Card key={index} className="bg-card border-border">
            <CardContent className="pt-6 text-center">
              <img
                src={member.image || "/placeholder.svg?height=100&width=100"}
                alt={member.name}
                className="mx-auto h-20 w-20 rounded-full object-cover mb-3"
              />
              <h3 className="font-semibold text-foreground">{member.name}</h3>
              <p className="text-sm text-muted-foreground mb-1">{member.role}</p>
              <p className="text-xs text-muted-foreground">{member.email}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
