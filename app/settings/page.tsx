"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Camera, UserIcon } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">General Settings</h1>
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

            {/* Site Name and Copy Right */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="siteName">Site Name</Label>
                <Input id="siteName" placeholder="Enter site name" className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="copyRight">Copy Right</Label>
                <Input id="copyRight" placeholder="All rights reserved@2025/english" className="bg-background" />
              </div>
            </div>

            {/* Origin Title and Origin Slogan */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="originTitle">Origin Title</Label>
                <Input id="originTitle" placeholder="Bright web is a hybrid dashboard" className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="originSlogan">Origin Slogan</Label>
                <Input id="originSlogan" placeholder="Bright web is a hybrid dashboard" className="bg-background" />
              </div>
            </div>

            {/* SEO Title and SEO Description */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="seoTitle">SEO Title</Label>
                <Input id="seoTitle" placeholder="Bright web is a hybrid dashboard" className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="seoDescription">SEO Description</Label>
                <Input id="seoDescription" placeholder="Bright web is a hybrid dashboard" className="bg-background" />
              </div>
            </div>

            {/* SEO Keywords */}
            <div className="space-y-2">
              <Label htmlFor="seoKeywords">SEO Keywords</Label>
              <Input id="seoKeywords" placeholder="CEO" className="bg-background" />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button type="submit" className="bg-primary hover:bg-primary/90 px-8">
                Save
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
