"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/status-badge"
import { Filter, Calendar, ChevronLeft, ChevronRight } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const orderData = [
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
    date: "23 Nov 2019",
    type: "Medicine",
    status: "rejected" as const,
  },
  {
    id: "00004",
    name: "Gilbert Johnston",
    address: "768 Destiny Lake Suite 600",
    date: "06 Feb 2019",
    type: "Mobile",
    status: "complete" as const,
  },
  {
    id: "00005",
    name: "Alan Cain",
    address: "042 Mylene Throughway",
    date: "29 Jul 2019",
    type: "Watch",
    status: "processing" as const,
  },
  {
    id: "00006",
    name: "Alfred Murray",
    address: "543 Weimann Mountain",
    date: "15 Aug 2019",
    type: "Medicine",
    status: "complete" as const,
  },
  {
    id: "00007",
    name: "Maggie Sullivan",
    address: "New Scottfurt",
    date: "21 Dec 2019",
    type: "Watch",
    status: "processing" as const,
  },
  {
    id: "00008",
    name: "Rosie Todd",
    address: "New Jan",
    date: "30 Apr 2019",
    type: "Medicine",
    status: "pending" as const,
  },
  {
    id: "00009",
    name: "Dollie Hines",
    address: "124 Levin Forge Suite 375",
    date: "09 Jan 2019",
    type: "Book",
    status: "processing" as const,
  },
]

export default function OrderListsPage() {
  const [filterDate, setFilterDate] = useState("14 Feb 2019")
  const [filterType, setFilterType] = useState<string | null>(null)
  const [filterStatus, setFilterStatus] = useState<string | null>(null)

  const filteredOrders = orderData.filter((order) => {
    if (filterDate && order.date !== filterDate) return false
    if (filterType && order.type !== filterType) return false
    if (filterStatus && order.status !== filterStatus) return false
    return true
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Order Lists</h1>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="pt-6">
          {/* Filters */}
          <div className="mb-6 flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Filter By</span>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Calendar className="h-4 w-4" />
                  {filterDate || "Date"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setFilterDate("14 Feb 2019")}>14 Feb 2019</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterDate("23 Nov 2019")}>23 Nov 2019</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setFilterDate("06 Feb 2019")}>06 Feb 2019</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  {filterType || "Order Type"}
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
                <Button variant="outline" size="sm">
                  {filterStatus || "Order Status"}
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

            <Button
              variant="ghost"
              size="sm"
              className="text-orange-400 hover:text-orange-300"
              onClick={() => {
                setFilterDate("14 Feb 2019")
                setFilterType(null)
                setFilterStatus(null)
              }}
            >
              Reset Filter
            </Button>
          </div>

          {/* Table */}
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
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-muted/50 transition-colors">
                    <td className="py-4 text-sm font-medium">{order.id}</td>
                    <td className="py-4 text-sm">{order.name}</td>
                    <td className="py-4 text-sm text-muted-foreground">{order.address}</td>
                    <td className="py-4 text-sm text-muted-foreground">{order.date}</td>
                    <td className="py-4 text-sm text-muted-foreground">{order.type}</td>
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Showing 1-10 of 78</p>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" className="h-8 w-8 bg-transparent">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
