import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUp, ArrowDown, Users, ShoppingCart, DollarSign, TrendingUp } from "lucide-react"
import { StatusBadge } from "@/components/status-badge"

export default function DashboardPage() {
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
          <div className="h-80 flex items-center justify-center text-muted-foreground">
            <div className="text-center">
              <TrendingUp className="h-16 w-16 mx-auto mb-4 text-primary" />
              <p>Sales chart visualization would go here</p>
            </div>
          </div>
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
                <tr>
                  <td className="py-4 flex items-center gap-3">
                    <img src="/apple-watch-lifestyle.png" alt="Apple Watch" className="h-10 w-10 rounded" />
                    <span className="text-sm font-medium">Apple Watch</span>
                  </td>
                  <td className="py-4 text-sm text-muted-foreground">6096 Marjolaine Landing</td>
                  <td className="py-4 text-sm text-muted-foreground">12.09.2019 - 12:53 PM</td>
                  <td className="py-4 text-sm text-muted-foreground">423</td>
                  <td className="py-4 text-sm font-medium">$34,295</td>
                  <td className="py-4">
                    <StatusBadge status="complete">Delivered</StatusBadge>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
