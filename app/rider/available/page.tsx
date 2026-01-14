"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { MapPin, Clock, DollarSign, AlertTriangle, Package, Navigation, Store } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { RiderLayout } from "@/components/rider/rider-layout"
import { useAuth } from "@/context/auth-context"
import { useRider } from "@/context/rider-context"
import { useNotifications } from "@/context/notification-context"
import { useToast } from "@/hooks/use-toast"

export default function RiderAvailablePage() {
  const router = useRouter()
  const { user } = useAuth()
  const { riders, getAvailableDeliveries, acceptDelivery, rejectDelivery } = useRider()
  const { sendNotification } = useNotifications()
  const { toast } = useToast()

  useEffect(() => {
    if (!user || user.role !== "rider") {
      router.push("/login?redirect=/rider")
    }
  }, [user, router])

  if (!user || user.role !== "rider") return null

  const currentRider = riders.find((r) => r.email === user.email)
  const availableDeliveries = getAvailableDeliveries()

  const handleAccept = async (deliveryId: string) => {
    if (!currentRider) return
    await acceptDelivery(deliveryId, currentRider.id)
    const delivery = availableDeliveries.find((d) => d.id === deliveryId)
    if (delivery) {
      await sendNotification({
        userId: delivery.customerId,
        userRole: "customer",
        type: "delivery",
        title: "Rider Assigned",
        message: `${currentRider.name} is on the way to pick up your order.`,
        channels: ["push"],
        priority: "normal",
      })
    }
    toast({ title: "Delivery accepted!" })
    router.push("/rider/deliveries")
  }

  const handleReject = async (deliveryId: string) => {
    if (!currentRider) return
    await rejectDelivery(deliveryId, currentRider.id)
    toast({ title: "Delivery declined" })
  }

  const getDeliveryTypeColor = (type: string) => {
    switch (type) {
      case "emergency":
        return "bg-destructive text-destructive-foreground"
      case "fast":
        return "bg-info text-white"
      default:
        return "bg-muted"
    }
  }

  const emergencyDeliveries = availableDeliveries.filter((d) => d.deliveryType === "emergency")
  const fastDeliveries = availableDeliveries.filter((d) => d.deliveryType === "fast")
  const standardDeliveries = availableDeliveries.filter((d) => d.deliveryType === "standard")

  return (
    <RiderLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Available Orders</h1>
          <p className="text-muted-foreground">Accept delivery requests in your area</p>
        </div>

        {!currentRider?.isOnline && (
          <Card className="border-warning bg-warning/5">
            <CardContent className="flex items-center gap-3 p-4">
              <AlertTriangle className="h-5 w-5 text-warning" />
              <p className="text-sm">You are currently offline. Go online to accept deliveries.</p>
            </CardContent>
          </Card>
        )}

        {/* Emergency Orders */}
        {emergencyDeliveries.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-destructive flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 animate-pulse" />
              Emergency Orders ({emergencyDeliveries.length})
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {emergencyDeliveries.map((delivery) => (
                <Card key={delivery.id} className="border-destructive border-2">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{delivery.orderId}</CardTitle>
                      <Badge className={getDeliveryTypeColor(delivery.deliveryType)}>EMERGENCY</Badge>
                    </div>
                    <CardDescription className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Deliver within 10 minutes
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <Store className="h-4 w-4 mt-0.5 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Pickup</p>
                          <p className="font-medium">{delivery.vendorName}</p>
                          <p className="text-sm text-muted-foreground">{delivery.vendorAddress}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Navigation className="h-4 w-4 mt-0.5 text-success" />
                        <div>
                          <p className="text-xs text-muted-foreground">Deliver to</p>
                          <p className="font-medium">{delivery.customerName}</p>
                          <p className="text-sm text-muted-foreground">{delivery.customerAddress}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-lg bg-muted p-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm">{delivery.distance} km</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        <span className="font-semibold">${(delivery.deliveryFee * 2).toFixed(2)}</span>
                        <span className="text-xs text-muted-foreground">(2x bonus)</span>
                      </div>
                    </div>

                    {delivery.notes && (
                      <div className="rounded-lg bg-destructive/10 p-2 text-sm text-destructive">{delivery.notes}</div>
                    )}

                    <div className="flex gap-2">
                      <Button
                        className="flex-1"
                        onClick={() => handleAccept(delivery.id)}
                        disabled={!currentRider?.isOnline}
                      >
                        Accept
                      </Button>
                      <Button variant="outline" onClick={() => handleReject(delivery.id)}>
                        Decline
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Fast Delivery Orders */}
        {fastDeliveries.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-info flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Fast Delivery ({fastDeliveries.length})
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {fastDeliveries.map((delivery) => (
                <Card key={delivery.id} className="border-info">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{delivery.orderId}</CardTitle>
                      <Badge className={getDeliveryTypeColor(delivery.deliveryType)}>FAST</Badge>
                    </div>
                    <CardDescription className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Deliver within 15-20 minutes
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <Store className="h-4 w-4 mt-0.5 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Pickup</p>
                          <p className="font-medium">{delivery.vendorName}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Navigation className="h-4 w-4 mt-0.5 text-success" />
                        <div>
                          <p className="text-xs text-muted-foreground">Deliver to</p>
                          <p className="font-medium">{delivery.customerName}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-lg bg-muted p-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm">{delivery.distance} km</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        <span className="font-semibold">${(delivery.deliveryFee * 1.5).toFixed(2)}</span>
                        <span className="text-xs text-muted-foreground">(1.5x bonus)</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        className="flex-1"
                        onClick={() => handleAccept(delivery.id)}
                        disabled={!currentRider?.isOnline}
                      >
                        Accept
                      </Button>
                      <Button variant="outline" onClick={() => handleReject(delivery.id)}>
                        Decline
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Standard Orders */}
        {standardDeliveries.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Package className="h-5 w-5" />
              Standard Delivery ({standardDeliveries.length})
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {standardDeliveries.map((delivery) => (
                <Card key={delivery.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{delivery.orderId}</CardTitle>
                      <Badge variant="outline">STANDARD</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <Store className="h-4 w-4 mt-0.5 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">Pickup</p>
                          <p className="font-medium">{delivery.vendorName}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Navigation className="h-4 w-4 mt-0.5 text-success" />
                        <div>
                          <p className="text-xs text-muted-foreground">Deliver to</p>
                          <p className="font-medium">{delivery.customerName}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-lg bg-muted p-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm">{delivery.distance} km</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="h-4 w-4" />
                        <span className="font-semibold">${delivery.deliveryFee.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        className="flex-1"
                        onClick={() => handleAccept(delivery.id)}
                        disabled={!currentRider?.isOnline}
                      >
                        Accept
                      </Button>
                      <Button variant="outline" onClick={() => handleReject(delivery.id)}>
                        Decline
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {availableDeliveries.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Package className="h-16 w-16 text-muted-foreground" />
            <h3 className="mt-4 text-xl font-semibold">No orders available</h3>
            <p className="text-muted-foreground">New delivery requests will appear here.</p>
          </div>
        )}
      </div>
    </RiderLayout>
  )
}
