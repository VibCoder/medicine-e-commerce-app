"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  Package,
  DollarSign,
  TrendingUp,
  ArrowUpRight,
  Clock,
  MapPin,
  Star,
  Truck,
  CheckCircle,
  AlertTriangle,
  Navigation,
} from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { RiderLayout } from "@/components/rider/rider-layout"
import { useAuth } from "@/context/auth-context"
import { useRider } from "@/context/rider-context"

export default function RiderDashboard() {
  const router = useRouter()
  const { user } = useAuth()
  const { riders, deliveries, getRiderDeliveries, getAvailableDeliveries } = useRider()

  useEffect(() => {
    if (!user || user.role !== "rider") {
      router.push("/login?redirect=/rider")
    }
  }, [user, router])

  if (!user || user.role !== "rider") return null

  const currentRider = riders.find((r) => r.email === user.email)
  const riderDeliveries = currentRider ? getRiderDeliveries(currentRider.id) : []
  const availableDeliveries = getAvailableDeliveries()
  const activeDeliveries = riderDeliveries.filter((d) => d.status !== "delivered" && d.status !== "cancelled")
  const completedToday = riderDeliveries.filter(
    (d) =>
      d.status === "delivered" && d.deliveredAt && new Date(d.deliveredAt).toDateString() === new Date().toDateString(),
  ).length

  const stats = {
    totalDeliveries: currentRider?.totalDeliveries || 0,
    rating: currentRider?.rating || 0,
    earnings: currentRider?.earnings || 0,
    todayEarnings: completedToday * 5.5,
    completedToday,
    activeDeliveries: activeDeliveries.length,
    availableDeliveries: availableDeliveries.length,
  }

  const getDeliveryTypeColor = (type: string) => {
    switch (type) {
      case "emergency":
        return "bg-destructive text-destructive-foreground animate-pulse"
      case "fast":
        return "bg-info text-white"
      default:
        return "bg-muted"
    }
  }

  return (
    <RiderLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Rider Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user.name}. Here&apos;s your delivery overview.</p>
        </div>

        {/* Stats cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Today&apos;s Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.todayEarnings.toFixed(2)}</div>
              <div className="flex items-center text-xs text-success">
                <TrendingUp className="mr-1 h-3 w-3" />
                {stats.completedToday} deliveries today
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.earnings.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">{stats.totalDeliveries} total deliveries</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Rating</CardTitle>
              <Star className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.rating.toFixed(1)}</div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-3 w-3 ${star <= Math.round(stats.rating) ? "fill-warning text-warning" : "text-muted"}`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Deliveries</CardTitle>
              <Truck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeDeliveries}</div>
              <p className="text-xs text-muted-foreground">{stats.availableDeliveries} available nearby</p>
            </CardContent>
          </Card>
        </div>

        {/* Available Deliveries Alert */}
        {availableDeliveries.filter((d) => d.deliveryType === "emergency").length > 0 && (
          <Card className="border-destructive bg-destructive/5">
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-6 w-6 text-destructive animate-pulse" />
                <div>
                  <h3 className="font-semibold text-destructive">Emergency Delivery Available!</h3>
                  <p className="text-sm text-muted-foreground">An urgent delivery is waiting to be accepted</p>
                </div>
              </div>
              <Button variant="destructive" asChild>
                <Link href="/rider/available">View Now</Link>
              </Button>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Active Deliveries */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Active Deliveries</CardTitle>
                <CardDescription>Your current delivery assignments</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/rider/deliveries">
                  View All <ArrowUpRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              {activeDeliveries.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <CheckCircle className="h-12 w-12 text-success" />
                  <h3 className="mt-4 font-semibold">No active deliveries</h3>
                  <p className="text-sm text-muted-foreground">Check available orders to start delivering.</p>
                  <Button className="mt-4" asChild>
                    <Link href="/rider/available">Browse Available Orders</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeDeliveries.map((delivery) => (
                    <div key={delivery.id} className="rounded-lg border p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{delivery.orderId}</span>
                          <Badge className={getDeliveryTypeColor(delivery.deliveryType)}>
                            {delivery.deliveryType.toUpperCase()}
                          </Badge>
                        </div>
                        <Badge
                          variant="outline"
                          className={
                            delivery.status === "in_transit"
                              ? "bg-primary/10 text-primary"
                              : delivery.status === "picked_up"
                                ? "bg-info/10 text-info"
                                : ""
                          }
                        >
                          {delivery.status.replace("_", " ")}
                        </Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 mt-0.5 text-primary" />
                          <div>
                            <p className="text-xs text-muted-foreground">Pickup from:</p>
                            <p>{delivery.vendorName}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Navigation className="h-4 w-4 mt-0.5 text-success" />
                          <div>
                            <p className="text-xs text-muted-foreground">Deliver to:</p>
                            <p>{delivery.customerAddress}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          <span>{delivery.distance} km</span>
                          <span>-</span>
                          <span>${(delivery.deliveryFee + (delivery.tip || 0)).toFixed(2)} earnings</span>
                        </div>
                      </div>
                      <div className="mt-3">
                        <Button size="sm" className="w-full" asChild>
                          <Link href={`/rider/deliveries?id=${delivery.id}`}>Manage Delivery</Link>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Performance */}
          <Card>
            <CardHeader>
              <CardTitle>Performance</CardTitle>
              <CardDescription>Your delivery statistics this week</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Deliveries Completed</span>
                  <span className="font-medium">{stats.completedToday} / 10 daily goal</span>
                </div>
                <Progress value={(stats.completedToday / 10) * 100} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>On-time Delivery Rate</span>
                  <span className="font-medium">95%</span>
                </div>
                <Progress value={95} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Customer Satisfaction</span>
                  <span className="font-medium">98%</span>
                </div>
                <Progress value={98} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Acceptance Rate</span>
                  <span className="font-medium">85%</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button asChild>
                <Link href="/rider/available">
                  <Package className="mr-2 h-4 w-4" />
                  Browse Available Orders
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/rider/deliveries">
                  <Truck className="mr-2 h-4 w-4" />
                  Active Deliveries
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/rider/earnings">
                  <DollarSign className="mr-2 h-4 w-4" />
                  View Earnings
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </RiderLayout>
  )
}
