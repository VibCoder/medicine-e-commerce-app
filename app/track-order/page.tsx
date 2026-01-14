"use client"

import type React from "react"

import { useState } from "react"
import { Search, Package, Truck, CheckCircle, Clock, MapPin } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

// Mock tracking data
const mockTracking = {
  orderId: "ORD-2024-001",
  status: "shipped",
  trackingNumber: "TRK123456789",
  carrier: "FedEx",
  estimatedDelivery: "January 18, 2024",
  items: [
    { name: "Paracetamol 500mg", quantity: 2 },
    { name: "Vitamin D3 1000IU", quantity: 1 },
  ],
  shippingAddress: {
    name: "John Doe",
    street: "123 Main Street",
    city: "New York",
    state: "NY",
    zipCode: "10001",
  },
  timeline: [
    { status: "Order Placed", date: "Jan 15, 2024 10:30 AM", completed: true },
    { status: "Payment Confirmed", date: "Jan 15, 2024 10:35 AM", completed: true },
    { status: "Processing", date: "Jan 15, 2024 02:00 PM", completed: true },
    { status: "Shipped", date: "Jan 16, 2024 09:00 AM", completed: true, current: true },
    { status: "Out for Delivery", date: "Expected Jan 18", completed: false },
    { status: "Delivered", date: "", completed: false },
  ],
}

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState("")
  const [trackingResult, setTrackingResult] = useState<typeof mockTracking | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [notFound, setNotFound] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSearching(true)
    setNotFound(false)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (orderNumber.toUpperCase().includes("ORD") || orderNumber.toUpperCase().includes("TRK")) {
      setTrackingResult(mockTracking)
    } else {
      setTrackingResult(null)
      setNotFound(true)
    }
    setIsSearching(false)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <CartDrawer />
      <main className="flex-1 bg-muted/30">
        <div className="mx-auto max-w-3xl px-4 py-12">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2">Track Your Order</h1>
            <p className="text-muted-foreground">Enter your order number or tracking number to see delivery status</p>
          </div>

          {/* Search form */}
          <Card className="mb-8">
            <CardContent className="p-6">
              <form onSubmit={handleSearch} className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Enter order number (e.g., ORD-2024-001) or tracking number"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
                <Button type="submit" disabled={isSearching}>
                  {isSearching ? "Searching..." : "Track"}
                </Button>
              </form>
              <p className="mt-2 text-xs text-muted-foreground">
                Try searching for &quot;ORD-2024-001&quot; to see a demo result
              </p>
            </CardContent>
          </Card>

          {/* Not found message */}
          {notFound && (
            <Card className="mb-8">
              <CardContent className="p-6 text-center">
                <Package className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h2 className="text-lg font-semibold mb-2">Order not found</h2>
                <p className="text-muted-foreground">
                  We couldn&apos;t find an order with that number. Please check and try again.
                </p>
              </CardContent>
            </Card>
          )}

          {/* Tracking result */}
          {trackingResult && (
            <div className="space-y-6">
              {/* Order summary */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>{trackingResult.orderId}</CardTitle>
                      <CardDescription>Tracking: {trackingResult.trackingNumber}</CardDescription>
                    </div>
                    <Badge className="bg-info/10 text-info">
                      <Truck className="mr-1 h-3 w-3" />
                      {trackingResult.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="text-sm font-medium">Estimated Delivery</p>
                      <p className="text-muted-foreground">{trackingResult.estimatedDelivery}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Carrier</p>
                      <p className="text-muted-foreground">{trackingResult.carrier}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Delivery Progress</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    {trackingResult.timeline.map((step, index) => (
                      <div key={step.status} className="flex gap-4 pb-6 last:pb-0">
                        {/* Line */}
                        {index < trackingResult.timeline.length - 1 && (
                          <div
                            className={`absolute left-[15px] top-[30px] h-full w-0.5 ${
                              step.completed ? "bg-primary" : "bg-border"
                            }`}
                            style={{ height: "calc(100% - 30px)" }}
                          />
                        )}
                        {/* Icon */}
                        <div
                          className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                            step.current
                              ? "bg-primary text-primary-foreground"
                              : step.completed
                                ? "bg-primary/20 text-primary"
                                : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {step.status === "Delivered" ? (
                            <CheckCircle className="h-4 w-4" />
                          ) : step.status === "Out for Delivery" ? (
                            <Truck className="h-4 w-4" />
                          ) : step.status === "Shipped" ? (
                            <Package className="h-4 w-4" />
                          ) : (
                            <Clock className="h-4 w-4" />
                          )}
                        </div>
                        {/* Content */}
                        <div className="flex-1">
                          <p className={`font-medium ${step.current ? "text-primary" : ""}`}>{step.status}</p>
                          <p className="text-sm text-muted-foreground">{step.date || "Pending"}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Shipping address & items */}
              <div className="grid gap-6 sm:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      Shipping Address
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-medium">{trackingResult.shippingAddress.name}</p>
                    <p className="text-muted-foreground">{trackingResult.shippingAddress.street}</p>
                    <p className="text-muted-foreground">
                      {trackingResult.shippingAddress.city}, {trackingResult.shippingAddress.state}{" "}
                      {trackingResult.shippingAddress.zipCode}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      Items
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {trackingResult.items.map((item, index) => (
                        <li key={index} className="flex justify-between text-sm">
                          <span>{item.name}</span>
                          <span className="text-muted-foreground">x{item.quantity}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
