"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Star, Heart, ShoppingCart, ChevronLeft, ChevronRight, Search, Filter, Plus } from "lucide-react"
import { useState, useEffect } from "react"
import { useToast } from "@/hooks/use-toast"

const allProducts = [
  {
    id: 1,
    name: "Apple Watch Series 4",
    price: 230.0,
    category: "Electronics",
    rating: 4.5,
    reviews: 133,
    image: "/apple-watch-lifestyle.png",
    inStock: true,
  },
  {
    id: 2,
    name: "Air-Max-270",
    price: 60.0,
    category: "Fashion",
    rating: 4.5,
    reviews: 94,
    image: "/nike-shoes.png",
    inStock: true,
  },
  {
    id: 3,
    name: "Minimal Chair Tool",
    price: 24.59,
    category: "Furniture",
    rating: 4.5,
    reviews: 94,
    image: "/chair-product.png",
    inStock: true,
  },
  {
    id: 4,
    name: "Amafit Vip",
    price: 230.0,
    category: "Electronics",
    rating: 4.5,
    reviews: 133,
    image: "/smartwatch.png",
    inStock: false,
  },
  {
    id: 5,
    name: "Gumbo Mouse",
    price: 60.0,
    category: "Electronics",
    rating: 4.5,
    reviews: 94,
    image: "/gaming-mouse.png",
    inStock: true,
  },
  {
    id: 6,
    name: "Camera Tripod",
    price: 24.59,
    category: "Electronics",
    rating: 4.5,
    reviews: 94,
    image: "/camera-tripod.png",
    inStock: true,
  },
  {
    id: 7,
    name: "iPhone 15 Pro",
    price: 999.0,
    category: "Electronics",
    rating: 5.0,
    reviews: 256,
    image: "/modern-smartphone.png",
    inStock: true,
  },
  {
    id: 8,
    name: "MacBook Pro M3",
    price: 1999.0,
    category: "Electronics",
    rating: 4.8,
    reviews: 189,
    image: "/silver-macbook-on-desk.png",
    inStock: true,
  },
  {
    id: 9,
    name: "AirPods Pro",
    price: 249.0,
    category: "Electronics",
    rating: 4.7,
    reviews: 421,
    image: "/wireless-earbuds.png",
    inStock: true,
  },
  {
    id: 10,
    name: "iPad Air",
    price: 599.0,
    category: "Electronics",
    rating: 4.6,
    reviews: 178,
    image: "/ipad-on-desk.png",
    inStock: true,
  },
  {
    id: 11,
    name: "Magic Keyboard",
    price: 299.0,
    category: "Electronics",
    rating: 4.4,
    reviews: 92,
    image: "/mechanical-keyboard.png",
    inStock: false,
  },
  {
    id: 12,
    name: "Apple Pencil",
    price: 129.0,
    category: "Electronics",
    rating: 4.5,
    reviews: 156,
    image: "/single-wooden-pencil.png",
    inStock: true,
  },
]

const carouselSlides = [
  {
    id: 1,
    title: "Enjoy free home delivery in this summer",
    subtitle: "September 12-22",
    description: "Designer Furniture - Upto 40% Off. Exclusive Offer.",
    buttonText: "Get Started",
  },
  {
    id: 2,
    title: "New Electronics Collection",
    subtitle: "Limited Time Offer",
    description: "Premium Gadgets - Save up to 50%. Shop Now!",
    buttonText: "Shop Now",
  },
  {
    id: 3,
    title: "Fashion Week Special",
    subtitle: "March 20-30",
    description: "Trendy Apparel - Flat 35% Off. Don't Miss Out!",
    buttonText: "Explore",
  },
]

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [priceRange, setPriceRange] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: "Electronics",
    image: "",
    orderTime: new Date().toISOString().slice(0, 16),
  })
  const { toast } = useToast()
  const itemsPerPage = 6

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    const matchesPrice =
      priceRange === "All" ||
      (priceRange === "0-50" && product.price <= 50) ||
      (priceRange === "50-200" && product.price > 50 && product.price <= 200) ||
      (priceRange === "200-500" && product.price > 200 && product.price <= 500) ||
      (priceRange === "500+" && product.price > 500)

    return matchesSearch && matchesCategory && matchesPrice
  })

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentProducts = filteredProducts.slice(startIndex, endIndex)

  const categories = ["All", "Electronics", "Fashion", "Furniture"]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length)
  }

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.stock) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    toast({
      title: "Success",
      description: `Product "${newProduct.name}" has been added successfully`,
    })

    setIsAddDialogOpen(false)
    setNewProduct({
      name: "",
      description: "",
      price: "",
      stock: "",
      category: "Electronics",
      image: "",
      orderTime: new Date().toISOString().slice(0, 16),
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Products</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Product</DialogTitle>
              <DialogDescription>Fill in the details to add a new product to your inventory</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">
                    Product Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="name"
                    placeholder="Enter product name"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <select
                    id="category"
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                    className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Home & Garden">Home & Garden</option>
                    <option value="Sports">Sports</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Enter product description"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="price">
                    Price ($) <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stock">
                    Stock Quantity <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="stock"
                    type="number"
                    placeholder="0"
                    min="0"
                    value={newProduct.stock}
                    onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="orderTime">Order Time</Label>
                <Input
                  id="orderTime"
                  type="datetime-local"
                  value={newProduct.orderTime}
                  onChange={(e) => setNewProduct({ ...newProduct, orderTime: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="image">Image URL</Label>
                <Input
                  id="image"
                  placeholder="Enter image URL or path"
                  value={newProduct.image}
                  onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                />
                <p className="text-xs text-muted-foreground">
                  Enter the URL or path to the product image (e.g., /product-image.png)
                </p>
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddProduct}>Add Product</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="bg-primary text-primary-foreground border-0 overflow-hidden relative">
        <CardContent className="p-8">
          <div className="flex items-center justify-between">
            <div className="max-w-md">
              <p className="text-sm mb-2">{carouselSlides[currentSlide].subtitle}</p>
              <h2 className="text-3xl font-bold mb-4">{carouselSlides[currentSlide].title}</h2>
              <p className="mb-6">{carouselSlides[currentSlide].description}</p>
              <Button variant="secondary" className="bg-white text-primary hover:bg-white/90">
                {carouselSlides[currentSlide].buttonText}
              </Button>
            </div>
            <div className="hidden lg:block">
              <div className="h-48 w-48 rounded-full bg-primary-foreground/10" />
            </div>
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={prevSlide}
              className="h-8 w-8 rounded-full bg-white/20 hover:bg-white/30 text-white"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex gap-2">
              {carouselSlides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentSlide ? "w-8 bg-white" : "w-2 bg-white/50"
                  }`}
                />
              ))}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={nextSlide}
              className="h-8 w-8 rounded-full bg-white/20 hover:bg-white/30 text-white"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setCurrentPage(1)
                }}
                className="pl-9"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value)
                  setCurrentPage(1)
                }}
                className="rounded-lg border border-input bg-background px-3 py-2 text-sm"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <select
                value={priceRange}
                onChange={(e) => {
                  setPriceRange(e.target.value)
                  setCurrentPage(1)
                }}
                className="rounded-lg border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="All">All Prices</option>
                <option value="0-50">$0 - $50</option>
                <option value="50-200">$50 - $200</option>
                <option value="200-500">$200 - $500</option>
                <option value="500+">$500+</option>
              </select>
            </div>
          </div>
          <div className="mt-3 text-sm text-muted-foreground">
            Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {currentProducts.map((product) => (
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
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full bg-white/90 hover:bg-white">
                    <Heart className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="h-8 w-8 rounded-full bg-white/90 hover:bg-white"
                    disabled={!product.inStock}
                  >
                    <ShoppingCart className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold">{product.name}</h3>
                  <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">{product.category}</span>
                </div>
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
                  <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
                  <Button size="sm" variant="outline" className="bg-transparent">
                    Edit Product
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProducts.length > 0 && (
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

      {filteredProducts.length === 0 && (
        <Card className="bg-card border-border">
          <CardContent className="p-12 text-center">
            <Filter className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">No products found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
