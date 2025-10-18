"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { StatusBadge } from "@/components/status-badge"
import {
  Filter,
  ChevronLeft,
  ChevronRight,
  Search,
  Eye,
  Download,
  MoreVertical,
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useToast } from "@/hooks/use-toast"

const allOrders = [
  {
    id: "00001",
    name: "Christine Brooks",
    address: "089 Kutch Green Apt. 448",
    date: "14 Feb 2019",
    type: "Electric",
    status: "complete" as const,
    amount: 450.0,
    items: 3,
    trackingNumber: "TRK001234567",
  },
  {
    id: "00002",
    name: "Rosie Pearson",
    address: "979 Immanuel Ferry Suite 526",
    date: "14 Feb 2019",
    type: "Book",
    status: "processing" as const,
    amount: 125.5,
    items: 2,
    trackingNumber: "TRK001234568",
  },
  {
    id: "00003",
    name: "Darrell Caldwell",
    address: "8587 Frida Ports",
    date: "23 Nov 2019",
    type: "Medicine",
    status: "rejected" as const,
    amount: 89.99,
    items: 1,
    trackingNumber: "TRK001234569",
  },
  {
    id: "00004",
    name: "Gilbert Johnston",
    address: "768 Destiny Lake Suite 600",
    date: "06 Feb 2019",
    type: "Mobile",
    status: "complete" as const,
    amount: 999.0,
    items: 1,
    trackingNumber: "TRK001234570",
  },
  {
    id: "00005",
    name: "Alan Cain",
    address: "042 Mylene Throughway",
    date: "29 Jul 2019",
    type: "Watch",
    status: "processing" as const,
    amount: 350.0,
    items: 1,
    trackingNumber: "TRK001234571",
  },
  {
    id: "00006",
    name: "Alfred Murray",
    address: "543 Weimann Mountain",
    date: "15 Aug 2019",
    type: "Medicine",
    status: "complete" as const,
    amount: 45.0,
    items: 5,
    trackingNumber: "TRK001234572",
  },
  {
    id: "00007",
    name: "Maggie Sullivan",
    address: "New Scottfurt",
    date: "21 Dec 2019",
    type: "Watch",
    status: "processing" as const,
    amount: 275.0,
    items: 1,
    trackingNumber: "TRK001234573",
  },
  {
    id: "00008",
    name: "Rosie Todd",
    address: "New Jan",
    date: "30 Apr 2019",
    type: "Medicine",
    status: "pending" as const,
    amount: 67.5,
    items: 3,
    trackingNumber: "TRK001234574",
  },
  {
    id: "00009",
    name: "Dollie Hines",
    address: "124 Levin Forge Suite 375",
    date: "09 Jan 2019",
    type: "Book",
    status: "processing" as const,
    amount: 156.0,
    items: 4,
    trackingNumber: "TRK001234575",
  },
  ...Array.from({ length: 11 }, (_, i) => ({
    id: `000${10 + i}`,
    name: `Customer ${10 + i}`,
    address: `Address ${10 + i}`,
    date: "15 Mar 2019",
    type: ["Electric", "Book", "Medicine", "Mobile", "Watch"][i % 5],
    status: ["complete", "processing", "rejected", "pending"][i % 4] as const,
    amount: Math.random() * 1000,
    items: Math.floor(Math.random() * 5) + 1,
    trackingNumber: `TRK00123${4576 + i}`,
  })),
]

export default function OrderListsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterType, setFilterType] = useState<string | null>(null)
  const [filterStatus, setFilterStatus] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)
  const { toast } = useToast()
  const itemsPerPage = 10

  const filteredOrders = allOrders.filter((order) => {
    const matchesSearch =
      order.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.id.includes(searchQuery) ||
      order.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = !filterType || order.type === filterType
    const matchesStatus = !filterStatus || order.status === filterStatus
    return matchesSearch && matchesType && matchesStatus
  })

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentOrders = filteredOrders.slice(startIndex, endIndex)

  const statusCounts = {
    all: allOrders.length,
    complete: allOrders.filter((o) => o.status === "complete").length,
    processing: allOrders.filter((o) => o.status === "processing").length,
    pending: allOrders.filter((o) => o.status === "pending").length,
    rejected: allOrders.filter((o) => o.status === "rejected").length,
  }

  const handleUpdateStatus = (orderId: string, newStatus: "complete" | "processing" | "pending" | "rejected") => {
    toast({
      title: "Status updated",
      description: `Order ${orderId} status changed to ${newStatus}`,
    })
  }

  const handleExportOrders = () => {
    toast({
      title: "Export started",
      description: "Your order list is being exported...",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Order Lists</h1>
        <Button className="bg-primary hover:bg-primary/90 gap-2" onClick={handleExportOrders}>
          <Download className="h-4 w-4" />
          Export Orders
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <Package className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Orders</p>
                <p className="text-2xl font-bold">{statusCounts.all}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-emerald-500/10 p-2">
                <CheckCircle className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Complete</p>
                <p className="text-2xl font-bold">{statusCounts.complete}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-500/10 p-2">
                <Truck className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Processing</p>
                <p className="text-2xl font-bold">{statusCounts.processing}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-yellow-500/10 p-2">
                <Clock className="h-5 w-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold">{statusCounts.pending}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-red-500/10 p-2">
                <XCircle className="h-5 w-5 text-red-400" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Rejected</p>
                <p className="text-2xl font-bold">{statusCounts.rejected}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          {/* Search and Filters */}
          <div className="mb-6 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by name, ID, or tracking number..."
                className="pl-9"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setCurrentPage(1)
                }}
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    {filterType || "All Types"}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setFilterType(null)}>All Types</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterType("Electric")}>Electric</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterType("Book")}>Book</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterType("Medicine")}>Medicine</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterType("Mobile")}>Mobile</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterType("Watch")}>Watch</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    {filterStatus || "All Status"}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setFilterStatus(null)}>All Status</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterStatus("complete")}>Complete</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterStatus("processing")}>Processing</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterStatus("rejected")}>Rejected</DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilterStatus("pending")}>Pending</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {(filterType || filterStatus || searchQuery) && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-orange-400 hover:text-orange-300"
                  onClick={() => {
                    setSearchQuery("")
                    setFilterType(null)
                    setFilterStatus(null)
                    setCurrentPage(1)
                  }}
                >
                  Reset
                </Button>
              )}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">ORDER ID</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">CUSTOMER</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">ADDRESS</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">DATE</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">TYPE</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">AMOUNT</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">STATUS</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {currentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-muted/50 transition-colors">
                    <td className="py-4">
                      <div>
                        <p className="text-sm font-medium">{order.id}</p>
                        <p className="text-xs text-muted-foreground">{order.trackingNumber}</p>
                      </div>
                    </td>
                    <td className="py-4">
                      <div>
                        <p className="text-sm font-medium">{order.name}</p>
                        <p className="text-xs text-muted-foreground">{order.items} items</p>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-muted-foreground max-w-xs truncate">{order.address}</td>
                    <td className="py-4 text-sm text-muted-foreground">{order.date}</td>
                    <td className="py-4">
                      <span className="text-sm bg-muted px-2 py-1 rounded">{order.type}</span>
                    </td>
                    <td className="py-4 text-sm font-medium">${order.amount.toFixed(2)}</td>
                    <td className="py-4">
                      <StatusBadge status={order.status}>
                        {order.status === "complete"
                          ? "Complete"
                          : order.status === "processing"
                            ? "Processing"
                            : order.status === "rejected"
                              ? "Rejected"
                              : "Pending"}
                      </StatusBadge>
                    </td>
                    <td className="py-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => setSelectedOrder(order.id)}>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "complete")}>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Mark Complete
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "processing")}>
                            <Truck className="h-4 w-4 mr-2" />
                            Mark Processing
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleUpdateStatus(order.id, "rejected")}>
                            <XCircle className="h-4 w-4 mr-2" />
                            Mark Rejected
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredOrders.length === 0 && (
            <div className="py-12 text-center">
              <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No orders found</h3>
              <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
            </div>
          )}

          {/* Pagination */}
          {filteredOrders.length > 0 && (
            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {startIndex + 1}-{Math.min(endIndex, filteredOrders.length)} of {filteredOrders.length}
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
    </div>
  )
}
