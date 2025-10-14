"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Heart, ShoppingCart, ChevronLeft, ChevronRight } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Apple Watch Series 4",
    price: "$230.00",
    rating: 4.5,
    reviews: 133,
    image: "/apple-watch-lifestyle.png",
  },
  {
    id: 2,
    name: "Air-Max-270",
    price: "$60.00",
    rating: 4.5,
    reviews: 94,
    image: "/nike-shoes.png",
  },
  {
    id: 3,
    name: "Minimal Chair Tool",
    price: "$24.59",
    rating: 4.5,
    reviews: 94,
    image: "/chair-product.png",
  },
  {
    id: 4,
    name: "Amafit Vip",
    price: "$230.00",
    rating: 4.5,
    reviews: 133,
    image: "/smartwatch.png",
  },
  {
    id: 5,
    name: "Gumbo Mouse",
    price: "$60.00",
    rating: 4.5,
    reviews: 94,
    image: "/gaming-mouse.png",
  },
  {
    id: 6,
    name: "Camera Tripod",
    price: "$24.59",
    rating: 4.5,
    reviews: 94,
    image: "/camera-tripod.png",
  },
]

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Products</h1>
        <Button className="bg-primary hover:bg-primary/90">Add Product</Button>
      </div>

      {/* Featured Banner */}
      <Card className="bg-primary text-primary-foreground border-0 overflow-hidden">
        <CardContent className="p-8">
          <div className="flex items-center justify-between">
            <div className="max-w-md">
              <p className="text-sm mb-2">September 12-22</p>
              <h2 className="text-3xl font-bold mb-4">Enjoy free home delivery in this summer</h2>
              <p className="mb-6">Designer Furniture - Upto 40% Off. Exclusive Offer.</p>
              <Button variant="secondary" className="bg-white text-primary hover:bg-white/90">
                Get Started
              </Button>
            </div>
            <div className="hidden lg:block">
              <div className="h-48 w-48 rounded-full bg-primary-foreground/10" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Card key={product.id} className="bg-card border-border group overflow-hidden">
            <CardContent className="p-0">
              <div className="relative aspect-square bg-muted overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg?height=300&width=300"}
                  alt={product.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full bg-white/90 hover:bg-white">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full bg-white/90 hover:bg-white">
                    <ShoppingCart className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold mb-2">{product.name}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">({product.reviews})</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary">{product.price}</span>
                  <Button size="sm" variant="outline" className="bg-transparent">
                    Edit Product
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-2">
        <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
          <ChevronRight className="h-8 w-8" />
        </Button>
      </div>
    </div>
  )
}
