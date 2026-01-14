"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  Package,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  Clock,
  AlertTriangle,
  CheckCircle,
  Truck,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { VendorLayout } from "@/components/vendor/vendor-layout"
import { useAuth } from "@/context/auth-context"
import { useVendor } from "@/context/vendor-context"

export default function VendorDashboard() {
  const router = useRouter()
  const { user } = useAuth()
  const { vendorOrders } = useVendor()

  useEffect(() => {
    if (!user || user.role !== "vendor") {
      router.push("/login?redirect=/vendor")
    }
  }, [user, router])

  if (!user || user.role !== "vendor") return null

  const stats = {
    totalRevenue: 12500,
    revenueChange: 15.2,
    totalOrders: 156,
    ordersChange: 8.5,
    pendingOrders: vendorOrders.filter((o) => o.status === "pending").length,
    activeProducts: 45,
    lowStockProducts: 3,
  }

  const pendingOrders = vendorOrders.filter((o) => o.status === "pending" || o.status === "confirmed")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-warning/10 text-warning"
      case "confirmed":
        return "bg-info/10 text-info"
      case "preparing":
        return "bg-primary/10 text-primary"
      case "ready":
        return "bg-success/10 text-success"
      default:
        return "bg-muted"
    }
  }

  return (
    <VendorLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Vendor Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, {user.shopName || user.name}. Here&apos;s your store overview.
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</div>
              <div className="flex items-center text-xs text-success">
                <TrendingUp className="mr-1 h-3 w-3" />+{stats.revenueChange}% from last month
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalOrders}</div>
              <div className="flex items-center text-xs text-success">
                <TrendingUp className="mr-1 h-3 w-3" />+{stats.ordersChange}% from last month
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">{stats.pendingOrders}</div>
              <p className="text-xs text-muted-foreground">Require attention</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeProducts}</div>
              <div className="flex items-center text-xs text-warning">
                <AlertTriangle className="mr-1 h-3 w-3" />
                {stats.lowStockProducts} low stock
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Pending Orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Pending Orders</CardTitle>
              <CardDescription>Orders waiting for your confirmation</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/vendor/orders">
                View All <ArrowUpRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {pendingOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <CheckCircle className="h-12 w-12 text-success" />
                <h3 className="mt-4 font-semibold">All caught up!</h3>
                <p className="text-sm text-muted-foreground">No pending orders at the moment.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {pendingOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between rounded-lg border p-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full ${order.deliveryType === "emergency" ? "bg-destructive/10" : "bg-muted"}`}
                      >
                        {order.deliveryType === "emergency" ? (
                          <AlertTriangle className="h-5 w-5 text-destructive" />
                        ) : (
                          <ShoppingCart className="h-5 w-5" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{order.orderId}</span>
                          {order.deliveryType === "emergency" && (
                            <Badge variant="destructive" className="text-xs">
                              EMERGENCY
                            </Badge>
                          )}
                          {order.deliveryType === "fast" && (
                            <Badge className="bg-info/10 text-info text-xs">FAST</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{order.customerName}</p>
                        <p className="text-xs text-muted-foreground">
                          {order.items.length} items - ${order.total.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                      <Button size="sm" asChild>
                        <Link href={`/vendor/orders?id=${order.id}`}>Process</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button asChild>
                <Link href="/vendor/products/new">
                  <Package className="mr-2 h-4 w-4" />
                  Add Product
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/vendor/orders">
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  View Orders
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/vendor/deliveries">
                  <Truck className="mr-2 h-4 w-4" />
                  Track Deliveries
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </VendorLayout>
  )
}
