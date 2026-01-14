"use client"

import Link from "next/link"
import Image from "next/image"
import { CheckCircle, Package, Truck, Mail, ArrowRight, Download, Copy } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useOrders } from "@/context/order-context"
import { useToast } from "@/hooks/use-toast"

export default function OrderConfirmationPage() {
  const { currentOrder } = useOrders()
  const { toast } = useToast()

  const copyOrderId = () => {
    if (currentOrder) {
      navigator.clipboard.writeText(currentOrder.id)
      toast({
        title: "Copied!",
        description: "Order ID copied to clipboard.",
      })
    }
  }

  // Show placeholder if no current order (e.g., direct page visit)
  if (!currentOrder) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <CartDrawer />
        <main className="flex-1 flex items-center justify-center bg-muted/30 px-4">
          <Card className="max-w-md text-center">
            <CardContent className="p-8">
              <Package className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
              <h2 className="text-2xl font-bold mb-2">No Recent Order</h2>
              <p className="text-muted-foreground mb-6">
                You don&apos;t have a recent order to display. Place an order to see the confirmation.
              </p>
              <Button asChild>
                <Link href="/products">Start Shopping</Link>
              </Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <CartDrawer />
      <main className="flex-1 bg-muted/30">
        <div className="mx-auto max-w-3xl px-4 py-12">
          {/* Success message */}
          <div className="text-center mb-8">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-success/20 p-4">
                <CheckCircle className="h-16 w-16 text-success" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
            <p className="text-muted-foreground">
              Thank you for your order. We&apos;ve sent a confirmation email to{" "}
              <span className="font-medium text-foreground">{currentOrder.shippingAddress.email}</span>
            </p>
          </div>

          {/* Order details */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Order Details</CardTitle>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono text-muted-foreground">{currentOrder.id}</span>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={copyOrderId}>
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Timeline */}
              <div className="flex items-center justify-between text-sm">
                <div className="flex flex-col items-center gap-2">
                  <div className="rounded-full bg-primary p-2 text-primary-foreground">
                    <CheckCircle className="h-4 w-4" />
                  </div>
                  <span className="text-xs">Confirmed</span>
                </div>
                <div className="flex-1 border-t-2 border-border mx-2" />
                <div className="flex flex-col items-center gap-2">
                  <div className="rounded-full bg-muted p-2 text-muted-foreground">
                    <Package className="h-4 w-4" />
                  </div>
                  <span className="text-xs text-muted-foreground">Processing</span>
                </div>
                <div className="flex-1 border-t-2 border-border mx-2" />
                <div className="flex flex-col items-center gap-2">
                  <div className="rounded-full bg-muted p-2 text-muted-foreground">
                    <Truck className="h-4 w-4" />
                  </div>
                  <span className="text-xs text-muted-foreground">Shipped</span>
                </div>
                <div className="flex-1 border-t-2 border-border mx-2" />
                <div className="flex flex-col items-center gap-2">
                  <div className="rounded-full bg-muted p-2 text-muted-foreground">
                    <Mail className="h-4 w-4" />
                  </div>
                  <span className="text-xs text-muted-foreground">Delivered</span>
                </div>
              </div>

              <Separator />

              {/* Items */}
              <div>
                <h3 className="font-medium mb-3">Items ({currentOrder.items.length})</h3>
                <div className="space-y-3">
                  {currentOrder.items.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-4">
                      <div className="relative h-16 w-16 overflow-hidden rounded-lg bg-muted">
                        <Image
                          src={item.product.images[0] || "/placeholder.svg"}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium line-clamp-1">{item.product.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Totals */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${currentOrder.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{currentOrder.shipping === 0 ? "Free" : `$${currentOrder.shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span>${currentOrder.tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>${currentOrder.total.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shipping & Delivery info */}
          <div className="grid gap-6 sm:grid-cols-2 mb-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Shipping Address</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">
                  {currentOrder.shippingAddress.firstName} {currentOrder.shippingAddress.lastName}
                </p>
                <p className="text-sm text-muted-foreground">{currentOrder.shippingAddress.street}</p>
                <p className="text-sm text-muted-foreground">
                  {currentOrder.shippingAddress.city}, {currentOrder.shippingAddress.state}{" "}
                  {currentOrder.shippingAddress.zipCode}
                </p>
                <p className="text-sm text-muted-foreground">{currentOrder.shippingAddress.phone}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Estimated Delivery</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">
                  {new Date(currentOrder.estimatedDelivery).toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
                {currentOrder.trackingNumber && (
                  <p className="mt-2 text-sm text-muted-foreground">
                    Tracking: <span className="font-mono">{currentOrder.trackingNumber}</span>
                  </p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button asChild>
              <Link href={`/track-order?order=${currentOrder.id}`}>
                <Truck className="mr-2 h-4 w-4" />
                Track Order
              </Link>
            </Button>
            <Button variant="outline" asChild className="bg-transparent">
              <Link href="/products">
                Continue Shopping
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" className="bg-transparent">
              <Download className="mr-2 h-4 w-4" />
              Download Invoice
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
