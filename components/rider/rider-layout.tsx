"use client"

import type React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Package,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  ChevronDown,
  Truck,
  MapPin,
  History,
  DollarSign,
  Power,
} from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { useAuth } from "@/context/auth-context"
import { useRider } from "@/context/rider-context"
import { useNotifications } from "@/context/notification-context"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/rider", label: "Dashboard", icon: LayoutDashboard },
  { href: "/rider/deliveries", label: "Active Deliveries", icon: Package, badge: "2" },
  { href: "/rider/available", label: "Available Orders", icon: MapPin },
  { href: "/rider/history", label: "History", icon: History },
  { href: "/rider/earnings", label: "Earnings", icon: DollarSign },
  { href: "/rider/settings", label: "Settings", icon: Settings },
]

interface RiderLayoutProps {
  children: React.ReactNode
}

export function RiderLayout({ children }: RiderLayoutProps) {
  const pathname = usePathname()
  const { user, logout, updateProfile } = useAuth()
  const { riders, toggleRiderOnline } = useRider()
  const { notifications } = useNotifications()
  const { toast } = useToast()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const currentRider = riders.find((r) => r.email === user?.email)
  const isOnline = currentRider?.isOnline || false
  const unreadCount = notifications.filter((n) => !n.isRead && n.userRole === "rider").length

  const handleToggleOnline = async () => {
    if (currentRider) {
      await toggleRiderOnline(currentRider.id)
      toast({ title: isOnline ? "You are now offline" : "You are now online" })
    }
  }

  return (
    <div className="min-h-screen bg-muted/30">
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-foreground/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform bg-card border-r border-border transition-transform lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center justify-between border-b border-border px-4">
            <Link href="/rider" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-600 text-white">
                <Truck className="h-5 w-5" />
              </div>
              <div>
                <span className="font-semibold">MedCare</span>
                <span className="ml-1 text-xs text-muted-foreground">Rider</span>
              </div>
            </Link>
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(false)}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Online/Offline Toggle */}
          <div className="border-b border-border p-4">
            <div className="flex items-center justify-between rounded-lg bg-muted p-3">
              <div className="flex items-center gap-2">
                <Power className={cn("h-4 w-4", isOnline ? "text-success" : "text-muted-foreground")} />
                <span className="text-sm font-medium">{isOnline ? "Online" : "Offline"}</span>
              </div>
              <Switch checked={isOnline} onCheckedChange={handleToggleOnline} />
            </div>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto p-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/rider" && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                    isActive
                      ? "bg-orange-600 text-white"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                  onClick={() => setSidebarOpen(false)}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                  {item.badge && (
                    <Badge variant="secondary" className={cn("ml-auto", isActive ? "bg-white/20 text-white" : "")}>
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              )
            })}
          </nav>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card px-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className={cn("h-2 w-2 rounded-full", isOnline ? "bg-success" : "bg-muted-foreground")} />
              <span className="text-sm font-medium lg:hidden">{isOnline ? "Online" : "Offline"}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] text-destructive-foreground">
                      {unreadCount}
                    </span>
                  )}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <div className="p-2 font-semibold">Notifications</div>
                <DropdownMenuSeparator />
                {notifications
                  .filter((n) => n.userRole === "rider")
                  .slice(0, 5)
                  .map((notif) => (
                    <DropdownMenuItem
                      key={notif.id}
                      className={cn("flex flex-col items-start p-3", notif.priority === "urgent" && "bg-destructive/5")}
                    >
                      <span className="font-medium">{notif.title}</span>
                      <span className="text-xs text-muted-foreground">{notif.message}</span>
                    </DropdownMenuItem>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-orange-600 text-white">{user?.name?.charAt(0) || "R"}</AvatarFallback>
                  </Avatar>
                  <span className="hidden md:inline">{user?.name}</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem asChild>
                  <Link href="/rider/settings">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  )
}
