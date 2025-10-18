"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  ArrowUp,
  ArrowDown,
  Users,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { StatusBadge } from "@/components/status-badge"
import { useState } from "react"
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// Mock data for deals with pagination
const dealsData = [
  {
    id: 1,
    product: "Apple Watch",
    image: "/apple-watch-lifestyle.png",
    location: "6096 Marjolaine Landing",
    date: "12.09.2019 - 12:53 PM",
    piece: 423,
    amount: 34295,
    status: "complete",
  },
  {
    id: 2,
    product: "iPhone 15 Pro",
    image: "/modern-smartphone.png",
    location: "2456 Esmeralda Parkway",
    date: "15.09.2019 - 03:21 PM",
    piece: 156,
    amount: 156000,
    status: "processing",
  },
  {
    id: 3,
    product: "MacBook Pro",
    image: "/silver-macbook-on-desk.png",
    location: "8923 Keebler Junction",
    date: "18.09.2019 - 09:15 AM",
    piece: 89,
    amount: 178000,
    status: "complete",
  },
  {
    id: 4,
    product: "AirPods Pro",
    image: "/wireless-earbuds.png",
    location: "1234 Tech Avenue",
    date: "20.09.2019 - 11:45 AM",
    piece: 567,
    amount: 141750,
    status: "pending",
  },
  {
    id: 5,
    product: "iPad Air",
    image: "/ipad-on-desk.png",
    location: "5678 Innovation Street",
    date: "22.09.2019 - 02:30 PM",
    piece: 234,
    amount: 140400,
    status: "complete",
  },
  {
    id: 6,
    product: "Magic Keyboard",
    image: "/mechanical-keyboard.png",
    location: "9012 Silicon Road",
    date: "25.09.2019 - 04:15 PM",
    piece: 345,
    amount: 103500,
    status: "rejected",
  },
  {
    id: 7,
    product: "Apple Pencil",
    image: "/single-wooden-pencil.png",
    location: "3456 Creative Lane",
    date: "28.09.2019 - 10:00 AM",
    piece: 678,
    amount: 88140,
    status: "complete",
  },
  {
    id: 8,
    product: "HomePod Mini",
    image: "/homepod.jpg",
    location: "7890 Sound Boulevard",
    date: "01.10.2019 - 01:20 PM",
    piece: 123,
    amount: 12300,
    status: "processing",
  },
  {
    id: 9,
    product: "AirTag 4-Pack",
    image: "/apple-airtag.png",
    location: "2345 Tracker Way",
    date: "05.10.2019 - 03:45 PM",
    piece: 890,
    amount: 88110,
    status: "complete",
  },
  {
    id: 10,
    product: "Mac Studio",
    image: "/mac-studio.jpg",
    location: "6789 Performance Drive",
    date: "08.10.2019 - 09:30 AM",
    piece: 45,
    amount: 89955,
    status: "pending",
  },
]

const salesData = [
  { month: "Jan", sales: 45000, orders: 320 },
  { month: "Feb", sales: 52000, orders: 380 },
  { month: "Mar", sales: 48000, orders: 350 },
  { month: "Apr", sales: 61000, orders: 420 },
  { month: "May", sales: 55000, orders: 390 },
  { month: "Jun", sales: 67000, orders: 450 },
  { month: "Jul", sales: 72000, orders: 480 },
  { month: "Aug", sales: 68000, orders: 460 },
  { month: "Sep", sales: 78000, orders: 510 },
  { month: "Oct", sales: 89000, orders: 580 },
]

export default function DashboardPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5
  const totalPages = Math.ceil(dealsData.length / itemsPerPage)

  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentDeals = dealsData.slice(startIndex, endIndex)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total User</CardTitle>
            <div className="rounded-lg bg-primary/10 p-2">
              <Users className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">40,689</div>
            <div className="flex items-center gap-1 text-sm text-emerald-400 mt-2">
              <ArrowUp className="h-4 w-4" />
              <span>8.5%</span>
              <span className="text-muted-foreground">Up from yesterday</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Order</CardTitle>
            <div className="rounded-lg bg-orange-500/10 p-2">
              <ShoppingCart className="h-5 w-5 text-orange-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">10293</div>
            <div className="flex items-center gap-1 text-sm text-emerald-400 mt-2">
              <ArrowUp className="h-4 w-4" />
              <span>1.3%</span>
              <span className="text-muted-foreground">Up from past week</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Sales</CardTitle>
            <div className="rounded-lg bg-emerald-500/10 p-2">
              <DollarSign className="h-5 w-5 text-emerald-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">$89,000</div>
            <div className="flex items-center gap-1 text-sm text-red-400 mt-2">
              <ArrowDown className="h-4 w-4" />
              <span>4.3%</span>
              <span className="text-muted-foreground">Down from yesterday</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Pending</CardTitle>
            <div className="rounded-lg bg-purple-500/10 p-2">
              <TrendingUp className="h-5 w-5 text-purple-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-foreground">2040</div>
            <div className="flex items-center gap-1 text-sm text-emerald-400 mt-2">
              <ArrowUp className="h-4 w-4" />
              <span>1.8%</span>
              <span className="text-muted-foreground">Up from yesterday</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sales Details Chart */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-semibold">Sales Details</CardTitle>
            <select className="rounded-lg border border-input bg-background px-3 py-1.5 text-sm">
              <option>October</option>
              <option>November</option>
              <option>December</option>
            </select>
          </div>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              sales: {
                label: "Sales ($)",
                color: "hsl(var(--primary))",
              },
              orders: {
                label: "Orders",
                color: "hsl(var(--chart-2))",
              },
            }}
            className="h-80"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" className="text-xs" />
                <YAxis className="text-xs" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="sales"
                  stroke="var(--color-sales)"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="orders"
                  stroke="var(--color-orders)"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Deals Details Table */}
      <Card className="bg-card border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-semibold">Deals Details</CardTitle>
            <select className="rounded-lg border border-input bg-background px-3 py-1.5 text-sm">
              <option>October</option>
              <option>November</option>
              <option>December</option>
            </select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Product Name</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Location</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Date - Time</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Piece</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Amount</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {currentDeals.map((deal) => (
                  <tr key={deal.id}>
                    <td className="py-4 flex items-center gap-3">
                      <img
                        src={deal.image || "/placeholder.svg"}
                        alt={deal.product}
                        className="h-10 w-10 rounded object-cover"
                      />
                      <span className="text-sm font-medium">{deal.product}</span>
                    </td>
                    <td className="py-4 text-sm text-muted-foreground">{deal.location}</td>
                    <td className="py-4 text-sm text-muted-foreground">{deal.date}</td>
                    <td className="py-4 text-sm text-muted-foreground">{deal.piece}</td>
                    <td className="py-4 text-sm font-medium">${deal.amount.toLocaleString()}</td>
                    <td className="py-4">
                      <StatusBadge status={deal.status}>
                        {deal.status === "complete" && "Delivered"}
                        {deal.status === "processing" && "Processing"}
                        {deal.status === "pending" && "Pending"}
                        {deal.status === "rejected" && "Rejected"}
                      </StatusBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Showing {startIndex + 1} to {Math.min(endIndex, dealsData.length)} of {dealsData.length} entries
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
              <div className="flex items-center gap-1">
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
        </CardContent>
      </Card>
    </div>
  )
}
