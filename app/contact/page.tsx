"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Camera, Mail, Phone, Calendar, UserIcon } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Add New Contact</h1>
        <Button className="bg-primary hover:bg-primary/90">Add New Contact</Button>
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
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="email" type="email" placeholder="Enter your email" className="pl-10 bg-background" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="phone" type="tel" placeholder="Enter your phone number" className="pl-10 bg-background" />
                </div>
              </div>
            </div>

            {/* Date of Birth and Gender */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input id="dob" type="date" className="pl-10 bg-background" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <select
                  id="gender"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Male</option>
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

      {/* Contact Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[
          { name: "Jason Price", email: "kathryn.murphy@example.com", image: "/contact-1.png" },
          { name: "Duane Dean", email: "nathan.roberts@example.com", image: "/contact-2.png" },
          { name: "Jonathan Barker", email: "sara.cruz@example.com", image: "/contact-3.png" },
          { name: "Rosie Glover", email: "jackson.graham@example.com", image: "/contact-4.png" },
          { name: "Patrick Greer", email: "jessica.hanson@example.com", image: "/contact-5.png" },
          { name: "Darrell Ortega", email: "alma.lawson@example.com", image: "/contact-6.png" },
        ].map((contact, index) => (
          <Card key={index} className="bg-card border-border">
            <CardContent className="pt-6 text-center">
              <img
                src={contact.image || "/placeholder.svg?height=100&width=100"}
                alt={contact.name}
                className="mx-auto h-24 w-24 rounded-full object-cover mb-4"
              />
              <h3 className="font-semibold text-foreground mb-1">{contact.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{contact.email}</p>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                <Mail className="mr-2 h-4 w-4" />
                Message
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
