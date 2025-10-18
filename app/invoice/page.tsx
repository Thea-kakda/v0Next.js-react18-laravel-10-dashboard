"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Printer, Send } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const invoiceItems = [
  { serial: 1, description: "Children Toy", quantity: 5, baseCost: "$20", totalCost: "$84" },
  { serial: 2, description: "Makeup", quantity: 2, baseCost: "$30", totalCost: "$120" },
  { serial: 3, description: "Asus Laptop", quantity: 8, baseCost: "$160", totalCost: "$500" },
  { serial: 4, description: "Iphone X", quantity: 4, baseCost: "$1000", totalCost: "$4000" },
]

export default function InvoicePage() {
  const { toast } = useToast()

  const handlePrint = () => {
    window.print()
    toast({
      title: "Printing invoice",
      description: "Opening print dialog...",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-foreground">Invoice</h1>
        <div className="flex gap-2 print:hidden">
          <Button variant="outline" className="gap-2 bg-transparent" onClick={handlePrint}>
            <Printer className="h-4 w-4" />
            Print
          </Button>
          <Button className="gap-2 bg-primary hover:bg-primary/90">
            <Send className="h-4 w-4" />
            Send
          </Button>
        </div>
      </div>

      <Card className="bg-card border-border">
        <CardContent className="p-8">
          {/* Invoice Header */}
          <div className="flex items-start justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Invoice From :</h2>
              <p className="text-sm font-semibold">Virginia Walker</p>
              <p className="text-sm text-muted-foreground">9694 Krajcik Locks Suite 635</p>
            </div>
            <div className="text-right">
              <h2 className="text-2xl font-bold mb-4">Invoice To :</h2>
              <p className="text-sm font-semibold">Austin Miller</p>
              <p className="text-sm text-muted-foreground">Bechertown</p>
            </div>
          </div>

          {/* Invoice Details */}
          <div className="grid grid-cols-2 gap-4 mb-8 p-4 bg-muted/50 rounded-lg">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Invoice Date :</p>
              <p className="text-sm font-semibold">12 Nov 2019</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Due Date :</p>
              <p className="text-sm font-semibold">25 Dec 2019</p>
            </div>
          </div>

          {/* Invoice Table */}
          <div className="overflow-x-auto mb-8">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Serial No.</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Description</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Quantity</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Base Cost</th>
                  <th className="pb-3 text-right text-sm font-medium text-muted-foreground">Total Cost</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {invoiceItems.map((item) => (
                  <tr key={item.serial}>
                    <td className="py-4 text-sm">{item.serial}</td>
                    <td className="py-4 text-sm">{item.description}</td>
                    <td className="py-4 text-sm">{item.quantity}</td>
                    <td className="py-4 text-sm">{item.baseCost}</td>
                    <td className="py-4 text-sm text-right font-semibold">{item.totalCost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Total */}
          <div className="flex justify-end">
            <div className="w-64 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">$4704</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Tax (10%)</span>
                <span className="font-semibold">$470</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Discount</span>
                <span className="font-semibold">-$284</span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="font-semibold">Total</span>
                <span className="text-lg font-bold text-primary">$4890</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
