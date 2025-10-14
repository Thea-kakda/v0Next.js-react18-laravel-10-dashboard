"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Edit, Trash2 } from "lucide-react"

const stockData = [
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
  {
    image: "/gaming-mouse.png",
    name: "Camera",
    category: "Electronics",
    price: "$450.00",
    piece: "52",
    colors: ["#374151", "#EF4444", "#8B5CF6"],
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

export default function ProductStockPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Product Stock</h1>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search product name" className="pl-9 bg-background" />
        </div>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="p-6">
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
                {stockData.map((product, index) => (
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
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-primary hover:text-primary/80">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-400 hover:text-red-300">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Showing 5-07 of 45</p>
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
  )
}
