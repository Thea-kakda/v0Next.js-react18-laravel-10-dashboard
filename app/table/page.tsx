"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/status-badge"
import { Search } from "lucide-react"

const tableData = [
  {
    id: "00001",
    name: "Christine Brooks",
    address: "089 Kutch Green Apt. 448",
    date: "14 Feb 2019",
    type: "Electric",
    status: "complete" as const,
  },
  {
    id: "00002",
    name: "Rosie Pearson",
    address: "979 Immanuel Ferry Suite 526",
    date: "14 Feb 2019",
    type: "Book",
    status: "processing" as const,
  },
  {
    id: "00003",
    name: "Darrell Caldwell",
    address: "8587 Frida Ports",
    date: "14 Feb 2019",
    type: "Medicine",
    status: "rejected" as const,
  },
  {
    id: "00004",
    name: "Gilbert Johnston",
    address: "768 Destiny Lake Suite 600",
    date: "14 Feb 2019",
    type: "Mobile",
    status: "complete" as const,
  },
  {
    id: "00005",
    name: "Alan Cain",
    address: "042 Mylene Throughway",
    date: "14 Feb 2019",
    type: "Watch",
    status: "processing" as const,
  },
  {
    id: "00006",
    name: "Alfred Murray",
    address: "543 Weimann Mountain",
    date: "14 Feb 2019",
    type: "Medicine",
    status: "complete" as const,
  },
]

const productData = [
  {
    image: "/apple-watch-lifestyle.png",
    name: "Apple Watch Series 4",
    category: "Digital Product",
    price: "$690.00",
    piece: "63",
    colors: ["#374151", "#6B7280", "#EF4444"],
  },
  {
    image: "/headphones-product.png",
    name: "Microsoft Headphones",
    category: "Digital Product",
    price: "$190.00",
    piece: "13",
    colors: ["#374151", "#EF4444", "#F59E0B"],
  },
  {
    image: "/womens-dress.png",
    name: "Women's Dress",
    category: "Fashion",
    price: "$640.00",
    piece: "635",
    colors: ["#EC4899", "#6B7280", "#8B5CF6"],
  },
]

export default function TablePage() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Table</h1>
      </div>

      {/* Main Table */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Table</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">ID</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">NAME</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">ADDRESS</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">DATE</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">TYPE</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">STATUS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {tableData.map((row) => (
                  <tr key={row.id} className="hover:bg-muted/50 transition-colors">
                    <td className="py-4 text-sm font-medium">{row.id}</td>
                    <td className="py-4 text-sm">{row.name}</td>
                    <td className="py-4 text-sm text-muted-foreground">{row.address}</td>
                    <td className="py-4 text-sm text-muted-foreground">{row.date}</td>
                    <td className="py-4 text-sm text-muted-foreground">{row.type}</td>
                    <td className="py-4">
                      <StatusBadge status={row.status}>
                        {row.status === "complete"
                          ? "Complete"
                          : row.status === "processing"
                            ? "Processing"
                            : "Rejected"}
                      </StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Product Table */}
      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Image</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Product Name</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Category</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Price</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Piece</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Available Color</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {productData.map((product, index) => (
                  <tr key={index} className="hover:bg-muted/50 transition-colors">
                    <td className="py-4">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="h-12 w-12 rounded object-cover"
                      />
                    </td>
                    <td className="py-4 text-sm font-medium">{product.name}</td>
                    <td className="py-4 text-sm text-muted-foreground">{product.category}</td>
                    <td className="py-4 text-sm font-medium">{product.price}</td>
                    <td className="py-4 text-sm text-muted-foreground">{product.piece}</td>
                    <td className="py-4">
                      <div className="flex gap-1">
                        {product.colors.map((color, i) => (
                          <div
                            key={i}
                            className="h-5 w-5 rounded-full border border-border"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Search className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-400 hover:text-red-300">
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
