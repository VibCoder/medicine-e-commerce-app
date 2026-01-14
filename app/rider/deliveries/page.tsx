"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { MapPin, Clock, Phone, Navigation, Package, CheckCircle, Store, Camera, AlertTriangle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { RiderLayout } from "@/components/rider/rider-layout"
import { useAuth } from "@/context/auth-context"
import { useRider, type Delivery } from "@/context/rider-context"
import { useNotifications } from "@/context/notification-context"
import { useToast } from "@/hooks/use-toast"

export default function RiderDeliveriesPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { riders, getRiderDeliveries, updateDeliveryStatus, completeDelivery } = useRider()
  const { sendNotification } = useNotifications()
  const { toast } = useToast()
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null)
  const [isCompleteDialogOpen, setIsCompleteDialogOpen] = useState(false)
  const [deliveryNotes, setDeliveryNotes] = useState("")

  useEffect(() => {
    if (!user || user.role !== "rider") {
      router.push("/login?redirect=/rider")
    }
  }, [user, router])

  if (!user || user.role !== "rider") return null

  const currentRider = riders.find((r) => r.email === user.email)
  const riderDeliveries = currentRider ? getRiderDeliveries(currentRider.id) : []
  const activeDeliveries = riderDeliveries.filter((d) => d.status !== "delivered" && d.status !== "cancelled")

  const handlePickedUp = async (delivery: Delivery) => {
    await updateDeliveryStatus(delivery.id, "picked_up")
    await sendNotification({
      userId: delivery.customerId,
      userRole: "customer",
      type: "delivery",
      title: "Order Picked Up",
      message: `Your order has been picked up and is on the way!`,
      channels: ["push"],
      priority: delivery.deliveryType === "emergency" ? "urgent" : "normal",
    })
    toast({ title: "Order marked as picked up" })
  }

  const handleInTransit = async (delivery: Delivery) => {
    await updateDeliveryStatus(delivery.id, "in_transit")
    await sendNotification({
      userId: delivery.customerId,
      userRole: "customer",
      type: "delivery",
      title: "Out for Delivery",
      message: `Your order is now out for delivery and will arrive soon!`,
      channels: ["push"],
      priority: delivery.deliveryType === "emergency" ? "urgent" : "normal",
    })
    toast({ title: "Order is now in transit" })
  }

  const handleCompleteDelivery = async () => {
    if (!selectedDelivery) return
    await completeDelivery(selectedDelivery.id, deliveryNotes)
    await sendNotification({
      userId: selectedDelivery.customerId,
      userRole: "customer",
      type: "delivery",
      title: "Order Delivered",
      message: `Your order ${selectedDelivery.orderId} has been delivered successfully!`,
      channels: ["push", "email"],
      priority: "normal",
    })
    toast({ title: "Delivery completed!" })
    setIsCompleteDialogOpen(false)
    setSelectedDelivery(null)
    setDeliveryNotes("")
  }

  const getStatusSteps = (status: string) => {
    const steps = ["accepted", "picked_up", "in_transit", "delivered"]
    const currentIndex = steps.indexOf(status)
    return steps.map((step, index) => ({
      step,
      completed: index <= currentIndex,
      current: index === currentIndex,
    }))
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

  return (
    <RiderLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Active Deliveries</h1>
          <p className="text-muted-foreground">Manage your current delivery assignments</p>
        </div>

        {activeDeliveries.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <Package className="h-16 w-16 text-muted-foreground" />
              <h3 className="mt-4 text-xl font-semibold">No active deliveries</h3>
              <p className="text-muted-foreground">Accept new orders to start delivering.</p>
              <Button className="mt-4" asChild>
                <a href="/rider/available">Browse Available Orders</a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {activeDeliveries.map((delivery) => (
              <Card
                key={delivery.id}
                className={delivery.deliveryType === "emergency" ? "border-destructive border-2" : ""}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CardTitle>{delivery.orderId}</CardTitle>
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
                      {delivery.status.replace("_", " ").toUpperCase()}
                    </Badge>
                  </div>
                  {delivery.deliveryType === "emergency" && (
                    <CardDescription className="flex items-center gap-1 text-destructive">
                      <AlertTriangle className="h-4 w-4" />
                      Priority delivery - deliver as fast as possible
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Progress Steps */}
                  <div className="flex justify-between">
                    {getStatusSteps(delivery.status).map(({ step, completed, current }, index) => (
                      <div key={step} className="flex flex-col items-center">
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full ${
                            completed ? "bg-success text-white" : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {completed ? <CheckCircle className="h-5 w-5" /> : index + 1}
                        </div>
                        <span className="mt-1 text-xs capitalize">{step.replace("_", " ")}</span>
                      </div>
                    ))}
                  </div>

                  {/* Pickup Location */}
                  <div className="rounded-lg border p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                        <Store className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground">Pickup from</p>
                        <p className="font-semibold">{delivery.vendorName}</p>
                        <p className="text-sm text-muted-foreground">{delivery.vendorAddress}</p>
                        <Button variant="outline" size="sm" className="mt-2 bg-transparent" asChild>
                          <a href={`tel:${delivery.vendorPhone}`}>
                            <Phone className="mr-1 h-4 w-4" />
                            Call Store
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Delivery Location */}
                  <div className="rounded-lg border p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success/10">
                        <Navigation className="h-5 w-5 text-success" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground">Deliver to</p>
                        <p className="font-semibold">{delivery.customerName}</p>
                        <p className="text-sm text-muted-foreground">{delivery.customerAddress}</p>
                        <div className="mt-2 flex gap-2">
                          <Button variant="outline" size="sm" asChild>
                            <a href={`tel:${delivery.customerPhone}`}>
                              <Phone className="mr-1 h-4 w-4" />
                              Call
                            </a>
                          </Button>
                          <Button variant="outline" size="sm">
                            <MapPin className="mr-1 h-4 w-4" />
                            Navigate
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Order Items</h4>
                    <div className="rounded-lg bg-muted p-3">
                      {delivery.items.map((item, idx) => (
                        <div key={idx} className="text-sm">
                          {item.productName} x{item.quantity}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Delivery Info */}
                  <div className="flex items-center justify-between rounded-lg bg-muted p-3">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{delivery.distance} km</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Est. {Math.round(delivery.distance * 5)} min</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Earnings</p>
                      <p className="font-semibold text-success">
                        ${(delivery.deliveryFee + (delivery.tip || 0)).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    {delivery.status === "accepted" && (
                      <Button className="flex-1" onClick={() => handlePickedUp(delivery)}>
                        <Package className="mr-2 h-4 w-4" />
                        Mark as Picked Up
                      </Button>
                    )}
                    {delivery.status === "picked_up" && (
                      <Button className="flex-1" onClick={() => handleInTransit(delivery)}>
                        <Navigation className="mr-2 h-4 w-4" />
                        Start Delivery
                      </Button>
                    )}
                    {delivery.status === "in_transit" && (
                      <Button
                        className="flex-1"
                        onClick={() => {
                          setSelectedDelivery(delivery)
                          setIsCompleteDialogOpen(true)
                        }}
                      >
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Complete Delivery
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Complete Delivery Dialog */}
        <Dialog open={isCompleteDialogOpen} onOpenChange={setIsCompleteDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Complete Delivery</DialogTitle>
              <DialogDescription>Confirm that you have delivered order {selectedDelivery?.orderId}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1 bg-transparent">
                  <Camera className="mr-2 h-4 w-4" />
                  Take Photo Proof
                </Button>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Delivery Notes (optional)</label>
                <Textarea
                  placeholder="Left at door, handed to customer, etc."
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCompleteDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCompleteDelivery}>
                <CheckCircle className="mr-2 h-4 w-4" />
                Confirm Delivery
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </RiderLayout>
  )
}
