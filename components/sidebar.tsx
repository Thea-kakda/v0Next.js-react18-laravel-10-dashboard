"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Package,
  Star,
  Inbox,
  ShoppingCart,
  Box,
  DollarSign,
  Calendar,
  CheckSquare,
  Users,
  FileText,
  Receipt,
  UserCircle,
  Settings,
  LogOut,
} from "lucide-react"

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Products", href: "/products", icon: Package },
  { name: "Favorites", href: "/favorites", icon: Star },
  { name: "Inbox", href: "/inbox", icon: Inbox },
  { name: "Order Lists", href: "/order-lists", icon: ShoppingCart },
  { name: "Product Stock", href: "/product-stock", icon: Box },
]

const pages = [
  { name: "Pricing", href: "/pricing", icon: DollarSign },
  { name: "Calendar", href: "/calendar", icon: Calendar },
  { name: "To-Do", href: "/todo", icon: CheckSquare },
  { name: "Contact", href: "/contact", icon: Users },
  { name: "Invoice", href: "/invoice", icon: Receipt },
  { name: "UI Elements", href: "/ui-elements", icon: FileText },
  { name: "Team", href: "/team", icon: UserCircle },
  { name: "Table", href: "/table", icon: FileText },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-screen w-64 flex-col bg-sidebar border-r border-sidebar-border">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-primary" />
          <span className="text-lg font-semibold text-sidebar-foreground">
            Dash<span className="text-primary">Stack</span>
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive ? "bg-primary text-primary-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}

        <div className="pt-4">
          <div className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Pages</div>
          {pages.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive ? "bg-primary text-primary-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent",
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Bottom Actions */}
      <div className="border-t border-sidebar-border p-3 space-y-1">
        <Link
          href="/settings"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
        >
          <Settings className="h-5 w-5" />
          Settings
        </Link>
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent transition-colors">
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  )
}
