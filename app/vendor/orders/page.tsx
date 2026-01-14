"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Search, Phone, MapPin, Clock, CheckCircle, XCircle, Truck, AlertTriangle, Package, User } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { VendorLayout } from "@/components/vendor/vendor-layout"
import { useAuth } from "@/context/auth-context"
import { useVendor, type VendorOrder } from "@/context/vendor-context"
import { useRider } from "@/context/rider-context"
import { useNotifications } from "@/context/notification-context"
import { useToast } from "@/hooks/use-toast"

export default function VendorOrdersPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { vendorOrders, updateOrderStatus, assignRiderToOrder } = useVendor()
  const { riders } = useRider()
  const { sendNotification } = useNotifications()
  const { toast } = useToast()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedOrder, setSelectedOrder] = useState<VendorOrder | null>(null)
  const [isAssignRiderDialogOpen, setIsAssignRiderDialogOpen] = useState(false)
  const [selectedRider, setSelectedRider] = useState<string>("")

  useEffect(() => {
    if (!user || user.role !== "vendor") {
      router.push("/login?redirect=/vendor")
    }
  }, [user, router])

  if (!user || user.role !== "vendor") return null

  const availableRiders = riders.filter((r) => r.isOnline && r.isAvailable && r.status === "active")

  const filterOrders = (status?: string) => {
    return vendorOrders.filter((order) => {
      const matchesSearch =
        order.orderId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesStatus = !status || status === "all" || order.status === status
      return matchesSearch && matchesStatus
    })
  }

  const handleConfirmOrder = async (order: VendorOrder) => {
    await updateOrderStatus(order.id, "confirmed")
    await sendNotification({
      userId: order.customerId,
      userRole: "customer",
      type: "order",
      title: "Order Confirmed",
      message: `Your order ${order.orderId} has been confirmed and is being prepared.`,
      channels: ["push", "email"],
      priority: "normal",
      actionUrl: `/orders/${order.orderId}`,
    })
    toast({ title: "Order confirmed" })
  }

  const handlePrepareOrder = async (order: VendorOrder) => {
    await updateOrderStatus(order.id, "preparing")
    toast({ title: "Order marked as preparing" })
  }

  const handleReadyForPickup = async (order: VendorOrder) => {
    await updateOrderStatus(order.id, "ready")
    if (order.riderId) {
      await sendNotification({
        userId: order.riderId,
        userRole: "rider",
        type: "delivery",
        title: "Order Ready for Pickup",
        message: `Order ${order.orderId} is ready for pickup at the store.`,
        channels: ["push", "sms"],
        priority: order.deliveryType === "emergency" ? "urgent" : "normal",
      })
    }
    toast({ title: "Order ready for pickup" })
  }

  const handleAssignRider = async () => {
    if (!selectedOrder || !selectedRider) return
    const rider = riders.find((r) => r.id === selectedRider)
    if (!rider) return

    await assignRiderToOrder(selectedOrder.id, selectedRider, rider.name)
    await sendNotification({
      userId: selectedRider,
      userRole: "rider",
      type: "delivery",
      title: selectedOrder.deliveryType === "emergency" ? "EMERGENCY Delivery Request" : "New Delivery Request",
      message: `New ${selectedOrder.deliveryType} delivery from ${user.shopName}. Customer: ${selectedOrder.customerName}`,
      channels: ["push", "sms"],
      priority: selectedOrder.deliveryType === "emergency" ? "urgent" : "normal",
    })
    toast({ title: "Rider assigned successfully" })
    setIsAssignRiderDialogOpen(false)
    setSelectedRider("")
    setSelectedOrder(null)
  }

  const handleCancelOrder = async (order: VendorOrder) => {
    await updateOrderStatus(order.id, "cancelled")
    await sendNotification({
      userId: order.customerId,
      userRole: "customer",
      type: "order",
      title: "Order Cancelled",
      message: `Your order ${order.orderId} has been cancelled. Contact support for assistance.`,
      channels: ["push", "email"],
      priority: "high",
    })
    toast({ title: "Order cancelled" })
  }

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
      case "picked_up":
        return "bg-purple-100 text-purple-600"
      case "delivered":
        return "bg-success/10 text-success"
      case "cancelled":
        return "bg-destructive/10 text-destructive"
      default:
        return "bg-muted"
    }
  }

  const OrderCard = ({ order }: { order: VendorOrder }) => (
    <Card className={order.deliveryType === "emergency" ? "border-destructive" : ""}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-semibold">{order.orderId}</span>
            {order.deliveryType === "emergency" && (
              <Badge variant="destructive" className="animate-pulse">
                EMERGENCY
              </Badge>
            )}
            {order.deliveryType === "fast" && <Badge className="bg-info text-white">FAST</Badge>}
          </div>
          <Badge className={getStatusColor(order.status)}>{order.status.replace("_", " ")}</Badge>
        </div>
        <CardDescription className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {new Date(order.createdAt).toLocaleString()}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Customer Info */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{order.customerName}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4" />
            {order.customerPhone}
          </div>
          <div className="flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mt-0.5" />
            {order.customerAddress}
          </div>
        </div>

        {/* Order Items */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Items</h4>
          <div className="space-y-1">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between text-sm">
                <span>
                  {item.productName} x{item.quantity}
                </span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between font-semibold pt-2 border-t">
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>

        {/* Rider Info */}
        {order.riderId && (
          <div className="flex items-center gap-2 rounded-lg bg-muted p-2">
            <Truck className="h-4 w-4" />
            <span className="text-sm">Rider: {order.riderName}</span>
          </div>
        )}

        {/* Notes */}
        {order.notes && (
          <div className="rounded-lg bg-warning/10 p-2 text-sm text-warning">
            <AlertTriangle className="inline h-4 w-4 mr-1" />
            {order.notes}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-2 pt-2">
          {order.status === "pending" && (
            <>
              <Button size="sm" onClick={() => handleConfirmOrder(order)}>
                <CheckCircle className="mr-1 h-4 w-4" />
                Confirm
              </Button>
              <Button size="sm" variant="destructive" onClick={() => handleCancelOrder(order)}>
                <XCircle className="mr-1 h-4 w-4" />
                Cancel
              </Button>
            </>
          )}
          {order.status === "confirmed" && (
            <>
              <Button size="sm" onClick={() => handlePrepareOrder(order)}>
                <Package className="mr-1 h-4 w-4" />
                Start Preparing
              </Button>
              {!order.riderId && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSelectedOrder(order)
                    setIsAssignRiderDialogOpen(true)
                  }}
                >
                  <Truck className="mr-1 h-4 w-4" />
                  Assign Rider
                </Button>
              )}
            </>
          )}
          {order.status === "preparing" && (
            <>
              <Button size="sm" onClick={() => handleReadyForPickup(order)}>
                <CheckCircle className="mr-1 h-4 w-4" />
                Ready for Pickup
              </Button>
              {!order.riderId && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSelectedOrder(order)
                    setIsAssignRiderDialogOpen(true)
                  }}
                >
                  <Truck className="mr-1 h-4 w-4" />
                  Assign Rider
                </Button>
              )}
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )

  return (
    <VendorLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Orders</h1>
          <p className="text-muted-foreground">Manage and process customer orders</p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-64 pl-9"
            />
          </div>
        </div>

        <Tabs defaultValue="pending">
          <TabsList>
            <TabsTrigger value="pending">Pending ({filterOrders("pending").length})</TabsTrigger>
            <TabsTrigger value="confirmed">Confirmed ({filterOrders("confirmed").length})</TabsTrigger>
            <TabsTrigger value="preparing">Preparing ({filterOrders("preparing").length})</TabsTrigger>
            <TabsTrigger value="ready">Ready ({filterOrders("ready").length})</TabsTrigger>
            <TabsTrigger value="all">All</TabsTrigger>
          </TabsList>

          {["pending", "confirmed", "preparing", "ready", "all"].map((status) => (
            <TabsContent key={status} value={status} className="mt-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filterOrders(status === "all" ? undefined : status).map((order) => (
                  <OrderCard key={order.id} order={order} />
                ))}
              </div>
              {filterOrders(status === "all" ? undefined : status).length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <Package className="h-12 w-12 text-muted-foreground" />
                  <h3 className="mt-4 font-semibold">No orders</h3>
                  <p className="text-sm text-muted-foreground">No orders found in this category.</p>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>

        {/* Assign Rider Dialog */}
        <Dialog open={isAssignRiderDialogOpen} onOpenChange={setIsAssignRiderDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Assign Rider</DialogTitle>
              <DialogDescription>Select a rider to deliver order {selectedOrder?.orderId}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Select value={selectedRider} onValueChange={setSelectedRider}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a rider" />
                </SelectTrigger>
                <SelectContent>
                  {availableRiders.length === 0 ? (
                    <SelectItem value="none" disabled>
                      No riders available
                    </SelectItem>
                  ) : (
                    availableRiders.map((rider) => (
                      <SelectItem key={rider.id} value={rider.id}>
                        <div className="flex items-center gap-2">
                          <span>{rider.name}</span>
                          <span className="text-xs text-muted-foreground">({rider.vehicleType})</span>
                        </div>
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAssignRiderDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAssignRider} disabled={!selectedRider}>
                Assign
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </VendorLayout>
  )
}
