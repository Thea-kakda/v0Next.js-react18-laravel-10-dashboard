"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Search,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Plus,
  Download,
  AlertTriangle,
  Package,
  TrendingUp,
  TrendingDown,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const allStockData = [
  {
    id: 1,
    image: "/apple-watch-lifestyle.png",
    name: "Apple Watch Series 4",
    sku: "AWC-001",
    category: "Digital Product",
    price: 690.0,
    piece: 63,
    lowStockThreshold: 20,
    colors: ["#374151", "#6B7280", "#EF4444"],
    lastRestocked: "2024-03-10",
  },
  {
    id: 2,
    image: "/headphones-product.png",
    name: "Microsoft Headphones",
    sku: "MSH-002",
    category: "Digital Product",
    price: 190.0,
    piece: 13,
    lowStockThreshold: 20,
    colors: ["#374151", "#EF4444", "#F59E0B"],
    lastRestocked: "2024-03-08",
  },
  {
    id: 3,
    image: "/womens-dress.png",
    name: "Women's Dress",
    sku: "WDR-003",
    category: "Fashion",
    price: 640.0,
    piece: 635,
    lowStockThreshold: 50,
    colors: ["#EC4899", "#6B7280", "#8B5CF6"],
    lastRestocked: "2024-03-15",
  },
  {
    id: 4,
    image: "/camera-tripod.png",
    name: "Camera",
    sku: "CAM-004",
    category: "Electronics",
    price: 450.0,
    piece: 52,
    lowStockThreshold: 30,
    colors: ["#374151", "#EF4444", "#8B5CF6"],
    lastRestocked: "2024-03-12",
  },
  {
    id: 5,
    image: "/gaming-mouse.png",
    name: "Gaming Mouse",
    sku: "GMS-005",
    category: "Electronics",
    price: 89.99,
    piece: 8,
    lowStockThreshold: 15,
    colors: ["#374151", "#EF4444", "#3B82F6"],
    lastRestocked: "2024-03-05",
  },
  {
    id: 6,
    image: "/nike-shoes.png",
    name: "Nike Air Max",
    sku: "NKE-006",
    category: "Fashion",
    price: 150.0,
    piece: 145,
    lowStockThreshold: 40,
    colors: ["#FFFFFF", "#374151", "#EF4444"],
    lastRestocked: "2024-03-14",
  },
  {
    id: 7,
    image: "/chair-product.png",
    name: "Office Chair",
    sku: "CHR-007",
    category: "Furniture",
    price: 299.0,
    piece: 3,
    lowStockThreshold: 10,
    colors: ["#374151", "#6B7280", "#8B5CF6"],
    lastRestocked: "2024-02-28",
  },
  {
    id: 8,
    image: "/smartwatch.png",
    name: "Smart Watch Pro",
    sku: "SWT-008",
    category: "Electronics",
    price: 399.0,
    piece: 87,
    lowStockThreshold: 25,
    colors: ["#374151", "#3B82F6", "#10B981"],
    lastRestocked: "2024-03-13",
  },
  ...Array.from({ length: 12 }, (_, i) => ({
    id: i + 9,
    image: "/placeholder.svg",
    name: `Product ${i + 9}`,
    sku: `PRD-00${i + 9}`,
    category: ["Electronics", "Fashion", "Furniture", "Digital Product"][i % 4],
    price: Math.random() * 500 + 50,
    piece: Math.floor(Math.random() * 200),
    lowStockThreshold: 20,
    colors: ["#374151", "#EF4444", "#3B82F6"],
    lastRestocked: "2024-03-10",
  })),
]

export default function ProductStockPage() {
  const [stockData, setStockData] = useState(allStockData)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState<string | null>(null)
  const [filterStock, setFilterStock] = useState<"all" | "low" | "out">("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [editingProduct, setEditingProduct] = useState<(typeof allStockData)[0] | null>(null)
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
  const { toast } = useToast()
  const itemsPerPage = 8

  const filteredStock = stockData.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !filterCategory || product.category === filterCategory
    const matchesStockFilter =
      filterStock === "all" ||
      (filterStock === "low" && product.piece > 0 && product.piece <= product.lowStockThreshold) ||
      (filterStock === "out" && product.piece === 0)
    return matchesSearch && matchesCategory && matchesStockFilter
  })

  const totalPages = Math.ceil(filteredStock.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentStock = filteredStock.slice(startIndex, endIndex)

  const totalProducts = stockData.length
  const totalValue = stockData.reduce((sum, item) => sum + item.price * item.piece, 0)
  const lowStockCount = stockData.filter((p) => p.piece > 0 && p.piece <= p.lowStockThreshold).length
  const outOfStockCount = stockData.filter((p) => p.piece === 0).length

  const handleEdit = (product: (typeof allStockData)[0]) => {
    setEditingProduct({ ...product })
    setIsEditDialogOpen(true)
  }

  const handleSaveEdit = () => {
    if (editingProduct) {
      setStockData(stockData.map((item) => (item.id === editingProduct.id ? editingProduct : item)))
      toast({
        title: "Product updated",
        description: `${editingProduct.name} has been updated successfully.`,
      })
      setIsEditDialogOpen(false)
      setEditingProduct(null)
    }
  }

  const handleDelete = (id: number, name: string) => {
    setStockData(stockData.filter((item) => item.id !== id))
    toast({
      title: "Product deleted",
      description: `${name} has been removed from inventory.`,
      variant: "destructive",
    })
  }

  const getStockStatus = (piece: number, threshold: number) => {
    if (piece === 0) return { label: "Out of Stock", color: "destructive" as const }
    if (piece <= threshold) return { label: "Low Stock", color: "warning" as const }
    return { label: "In Stock", color: "success" as const }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Product Stock</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button className="bg-primary hover:bg-primary/90 gap-2">
            <Plus className="h-4 w-4" />
            Add Product
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Products</p>
                <p className="text-2xl font-bold">{totalProducts}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-emerald-500/10 p-2">
                <TrendingUp className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-2xl font-bold">${totalValue.toFixed(0)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-yellow-500/10 p-2">
                <AlertTriangle className="h-5 w-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Low Stock</p>
                <p className="text-2xl font-bold">{lowStockCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-red-500/10 p-2">
                <TrendingDown className="h-5 w-5 text-red-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Out of Stock</p>
                <p className="text-2xl font-bold">{outOfStockCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="p-6">
          {/* Search and Filters */}
          <div className="mb-6 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by product name or SKU..."
                className="pl-9 bg-background"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setCurrentPage(1)
                }}
              />
            </div>
            <div className="flex gap-2">
              <select
                value={filterCategory || ""}
                onChange={(e) => {
                  setFilterCategory(e.target.value || null)
                  setCurrentPage(1)
                }}
                className="rounded-lg border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Fashion">Fashion</option>
                <option value="Furniture">Furniture</option>
                <option value="Digital Product">Digital Product</option>
              </select>
              <select
                value={filterStock}
                onChange={(e) => {
                  setFilterStock(e.target.value as "all" | "low" | "out")
                  setCurrentPage(1)
                }}
                className="rounded-lg border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="all">All Stock</option>
                <option value="low">Low Stock</option>
                <option value="out">Out of Stock</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Product</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">SKU</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Category</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Price</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Stock</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Colors</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {currentStock.map((product) => {
                  const status = getStockStatus(product.piece, product.lowStockThreshold)
                  return (
                    <tr key={product.id} className="hover:bg-muted/50 transition-colors">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.image || "/placeholder.svg"}
                            alt={product.name}
                            className="h-12 w-12 rounded object-cover"
                          />
                          <span className="text-sm font-medium">{product.name}</span>
                        </div>
                      </td>
                      <td className="py-4 text-sm text-muted-foreground">{product.sku}</td>
                      <td className="py-4">
                        <span className="text-sm bg-muted px-2 py-1 rounded">{product.category}</span>
                      </td>
                      <td className="py-4 text-sm font-medium">${product.price.toFixed(2)}</td>
                      <td className="py-4">
                        <div>
                          <p className="text-sm font-medium">{product.piece} units</p>
                          <p className="text-xs text-muted-foreground">
                            Value: ${(product.price * product.piece).toFixed(2)}
                          </p>
                        </div>
                      </td>
                      <td className="py-4">
                        <Badge
                          variant={status.color === "destructive" ? "destructive" : "secondary"}
                          className={
                            status.color === "warning"
                              ? "bg-yellow-500/10 text-yellow-400"
                              : status.color === "success"
                                ? "bg-emerald-500/10 text-emerald-400"
                                : ""
                          }
                        >
                          {status.label}
                        </Badge>
                      </td>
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
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-primary hover:text-primary/80"
                            onClick={() => handleEdit(product)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-red-400 hover:text-red-300"
                            onClick={() => handleDelete(product.id, product.name)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {filteredStock.length === 0 && (
            <div className="py-12 text-center">
              <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No products found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </div>
          )}

          {/* Pagination */}
          {filteredStock.length > 0 && (
            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {startIndex + 1}-{Math.min(endIndex, filteredStock.length)} of {filteredStock.length}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-transparent"
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>
                <div className="flex gap-1">
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((page) => (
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
                  className="bg-transparent"
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Product Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
            <DialogDescription>Update product information and stock levels.</DialogDescription>
          </DialogHeader>
          {editingProduct && (
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Product Name</Label>
                <Input
                  id="name"
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="sku">SKU</Label>
                  <Input
                    id="sku"
                    value={editingProduct.sku}
                    onChange={(e) => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="category">Category</Label>
                  <select
                    id="category"
                    value={editingProduct.category}
                    onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="Electronics">Electronics</option>
                    <option value="Fashion">Fashion</option>
                    <option value="Furniture">Furniture</option>
                    <option value="Digital Product">Digital Product</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="price">Price ($)</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: Number.parseFloat(e.target.value) })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="stock">Stock Quantity</Label>
                  <Input
                    id="stock"
                    type="number"
                    value={editingProduct.piece}
                    onChange={(e) => setEditingProduct({ ...editingProduct, piece: Number.parseInt(e.target.value) })}
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="threshold">Low Stock Threshold</Label>
                <Input
                  id="threshold"
                  type="number"
                  value={editingProduct.lowStockThreshold}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, lowStockThreshold: Number.parseInt(e.target.value) })
                  }
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
