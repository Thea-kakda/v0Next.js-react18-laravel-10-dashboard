"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Heart, ShoppingCart, Trash2, Eye, ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

const initialFavorites = [
  {
    id: 1,
    name: "Apple Watch Series 4",
    price: 230.0,
    rating: 4.5,
    reviews: 133,
    image: "/apple-watch-lifestyle.png",
    addedDate: "2024-01-15",
    inStock: true,
  },
  {
    id: 2,
    name: "Microsoft Headphones",
    price: 60.0,
    rating: 4.5,
    reviews: 94,
    image: "/headphones-product.png",
    addedDate: "2024-01-20",
    inStock: true,
  },
  {
    id: 3,
    name: "Women's Dress",
    price: 24.59,
    rating: 4.5,
    reviews: 94,
    image: "/womens-dress.png",
    addedDate: "2024-02-01",
    inStock: false,
  },
  {
    id: 4,
    name: "iPhone 15 Pro",
    price: 999.0,
    rating: 5.0,
    reviews: 256,
    image: "/modern-smartphone.png",
    addedDate: "2024-02-10",
    inStock: true,
  },
  {
    id: 5,
    name: "MacBook Pro M3",
    price: 1999.0,
    rating: 4.8,
    reviews: 189,
    image: "/silver-macbook-on-desk.png",
    addedDate: "2024-02-15",
    inStock: true,
  },
  {
    id: 6,
    name: "AirPods Pro",
    price: 249.0,
    rating: 4.7,
    reviews: 421,
    image: "/wireless-earbuds.png",
    addedDate: "2024-03-01",
    inStock: true,
  },
  {
    id: 7,
    name: "iPad Air",
    price: 599.0,
    rating: 4.6,
    reviews: 178,
    image: "/ipad-on-desk.png",
    addedDate: "2024-03-05",
    inStock: true,
  },
]

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState(initialFavorites)
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState("recent")
  const { toast } = useToast()
  const itemsPerPage = 6

  const sortedFavorites = [...favorites].sort((a, b) => {
    if (sortBy === "recent") {
      return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()
    } else if (sortBy === "price-low") {
      return a.price - b.price
    } else if (sortBy === "price-high") {
      return b.price - a.price
    } else if (sortBy === "rating") {
      return b.rating - a.rating
    }
    return 0
  })

  const totalPages = Math.ceil(sortedFavorites.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentFavorites = sortedFavorites.slice(startIndex, endIndex)

  const handleRemoveFavorite = (id: number, name: string) => {
    setFavorites(favorites.filter((item) => item.id !== id))
    toast({
      title: "Removed from favorites",
      description: `${name} has been removed from your favorites.`,
    })
  }

  const handleAddToCart = (name: string) => {
    toast({
      title: "Added to cart",
      description: `${name} has been added to your cart.`,
    })
  }

  const handleClearAll = () => {
    setFavorites([])
    toast({
      title: "Favorites cleared",
      description: "All items have been removed from your favorites.",
      variant: "destructive",
    })
  }

  const totalValue = favorites.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Favorites</h1>
          <p className="text-muted-foreground mt-1">
            {favorites.length} item{favorites.length !== 1 ? "s" : ""} • Total value: ${totalValue.toFixed(2)}
          </p>
        </div>
        {favorites.length > 0 && (
          <Button variant="destructive" onClick={handleClearAll}>
            <Trash2 className="h-4 w-4 mr-2" />
            Clear All
          </Button>
        )}
      </div>

      {favorites.length > 0 && (
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Sort by:</p>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value)
                  setCurrentPage(1)
                }}
                className="rounded-lg border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="recent">Recently Added</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </CardContent>
        </Card>
      )}

      {favorites.length === 0 ? (
        <Card className="bg-card border-border">
          <CardContent className="p-12 text-center">
            <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No favorites yet</h3>
            <p className="text-muted-foreground mb-4">Start adding products to your favorites to see them here</p>
            <Button className="bg-primary hover:bg-primary/90">Browse Products</Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {currentFavorites.map((product) => (
              <Card key={product.id} className="bg-card border-border group overflow-hidden">
                <CardContent className="p-0">
                  <div className="relative aspect-square bg-muted overflow-hidden">
                    <img
                      src={product.image || "/placeholder.svg?height=300&width=300"}
                      alt={product.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold">Out of Stock</span>
                      </div>
                    )}
                    <div className="absolute top-4 right-4">
                      <Button
                        size="icon"
                        variant="secondary"
                        className="h-8 w-8 rounded-full bg-white/90 hover:bg-white"
                        onClick={() => handleRemoveFavorite(product.id, product.name)}
                      >
                        <Heart className="h-4 w-4 fill-red-400 text-red-400" />
                      </Button>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary/90 text-primary-foreground text-xs px-2 py-1 rounded">
                        Added {new Date(product.addedDate).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold mb-2">{product.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xl font-bold text-primary">${product.price.toFixed(2)}</span>
                      {product.inStock && (
                        <span className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">In Stock</span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="flex-1 bg-primary hover:bg-primary/90"
                        onClick={() => handleAddToCart(product.name)}
                        disabled={!product.inStock}
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Button size="sm" variant="outline" className="bg-transparent">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <div className="flex gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className="w-8 h-8 p-0"
                    >
                      {page}
                    </Button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}
