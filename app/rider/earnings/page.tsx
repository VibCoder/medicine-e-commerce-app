"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { DollarSign, TrendingUp, Calendar, Truck } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { RiderLayout } from "@/components/rider/rider-layout"
import { useAuth } from "@/context/auth-context"
import { useRider } from "@/context/rider-context"

export default function RiderEarningsPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { riders, getRiderDeliveries } = useRider()

  useEffect(() => {
    if (!user || user.role !== "rider") {
      router.push("/login?redirect=/rider")
    }
  }, [user, router])

  if (!user || user.role !== "rider") return null

  const currentRider = riders.find((r) => r.email === user.email)
  const riderDeliveries = currentRider ? getRiderDeliveries(currentRider.id) : []
  const completedDeliveries = riderDeliveries.filter((d) => d.status === "delivered")

  const todayDeliveries = completedDeliveries.filter(
    (d) => d.deliveredAt && new Date(d.deliveredAt).toDateString() === new Date().toDateString(),
  )

  const weekDeliveries = completedDeliveries.filter((d) => {
    if (!d.deliveredAt) return false
    const deliveryDate = new Date(d.deliveredAt)
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    return deliveryDate >= weekAgo
  })

  const stats = {
    totalEarnings: currentRider?.earnings || 0,
    todayEarnings: todayDeliveries.reduce((sum, d) => sum + d.deliveryFee + (d.tip || 0), 0),
    weekEarnings: weekDeliveries.reduce((sum, d) => sum + d.deliveryFee + (d.tip || 0), 0),
    todayDeliveries: todayDeliveries.length,
    weekDeliveries: weekDeliveries.length,
    avgPerDelivery:
      completedDeliveries.length > 0
        ? completedDeliveries.reduce((sum, d) => sum + d.deliveryFee + (d.tip || 0), 0) / completedDeliveries.length
        : 0,
  }

  const recentEarnings = completedDeliveries.slice(0, 10).map((d) => ({
    id: d.id,
    orderId: d.orderId,
    date: d.deliveredAt || d.assignedAt || "",
    deliveryFee: d.deliveryFee,
    tip: d.tip || 0,
    total: d.deliveryFee + (d.tip || 0),
    type: d.deliveryType,
    bonus: d.deliveryType === "emergency" ? d.deliveryFee : d.deliveryType === "fast" ? d.deliveryFee * 0.5 : 0,
  }))

  return (
    <RiderLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Earnings</h1>
          <p className="text-muted-foreground">Track your delivery earnings and payouts</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Today&apos;s Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.todayEarnings.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">{stats.todayDeliveries} deliveries</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.weekEarnings.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">{stats.weekDeliveries} deliveries</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Earnings</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.totalEarnings.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Avg. Per Delivery</CardTitle>
              <Truck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${stats.avgPerDelivery.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">Including tips</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Earnings</CardTitle>
            <CardDescription>Your latest delivery payouts</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Base Fee</TableHead>
                  <TableHead>Bonus</TableHead>
                  <TableHead>Tip</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentEarnings.map((earning) => (
                  <TableRow key={earning.id}>
                    <TableCell className="font-medium">{earning.orderId}</TableCell>
                    <TableCell>{new Date(earning.date).toLocaleDateString()}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          earning.type === "emergency"
                            ? "bg-destructive/10 text-destructive"
                            : earning.type === "fast"
                              ? "bg-info/10 text-info"
                              : ""
                        }
                      >
                        {earning.type}
                      </Badge>
                    </TableCell>
                    <TableCell>${earning.deliveryFee.toFixed(2)}</TableCell>
                    <TableCell className="text-success">
                      {earning.bonus > 0 ? `+$${earning.bonus.toFixed(2)}` : "-"}
                    </TableCell>
                    <TableCell className="text-success">
                      {earning.tip > 0 ? `+$${earning.tip.toFixed(2)}` : "-"}
                    </TableCell>
                    <TableCell className="text-right font-semibold">
                      ${(earning.deliveryFee + earning.bonus + earning.tip).toFixed(2)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </RiderLayout>
  )
}
