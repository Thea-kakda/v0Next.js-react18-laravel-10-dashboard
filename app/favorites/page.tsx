import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Heart } from "lucide-react"

const favoriteProducts = [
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
    name: "Microsoft Headphones",
    price: "$60.00",
    rating: 4.5,
    reviews: 94,
    image: "/headphones-product.png",
  },
  {
    id: 3,
    name: "Women's Dress",
    price: "$24.59",
    rating: 4.5,
    reviews: 94,
    image: "/womens-dress.png",
  },
]

export default function FavoritesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Favorites</h1>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {favoriteProducts.map((product) => (
          <Card key={product.id} className="bg-card border-border group overflow-hidden">
            <CardContent className="p-0">
              <div className="relative aspect-square bg-muted overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg?height=300&width=300"}
                  alt={product.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full bg-white/90 hover:bg-white">
                    <Heart className="h-4 w-4 fill-red-400 text-red-400" />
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
                  <Button size="sm" className="bg-primary hover:bg-primary/90">
                    View Details
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
