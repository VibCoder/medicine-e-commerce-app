"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { CreditCard, Truck, Lock, ChevronLeft, CheckCircle, AlertCircle } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/context/cart-context"
import { useOrders, type ShippingAddress } from "@/context/order-context"
import { useAuth } from "@/context/auth-context"
import { useToast } from "@/hooks/use-toast"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, totalPrice, clearCart } = useCart()
  const { createOrder } = useOrders()
  const { user } = useAuth()
  const { toast } = useToast()

  const [step, setStep] = useState<"shipping" | "payment" | "review" | "success">("shipping")
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("card")
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
    firstName: user?.name.split(" ")[0] || "",
    lastName: user?.name.split(" ").slice(1).join(" ") || "",
    email: user?.email || "",
    phone: user?.phone || "",
    street: user?.address?.street || "",
    city: user?.address?.city || "",
    state: user?.address?.state || "",
    zipCode: user?.address?.zipCode || "",
    country: user?.address?.country || "USA",
  })
  const [cardDetails, setCardDetails] = useState({
    number: "",
    expiry: "",
    cvc: "",
    name: "",
  })

  const shipping = totalPrice >= 50 ? 0 : 5.99
  const tax = totalPrice * 0.08
  const total = totalPrice + shipping + tax

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep("payment")
  }

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep("review")
  }

  const handlePlaceOrder = async () => {
    setIsProcessing(true)
    try {
      await createOrder({ items, shippingAddress, paymentMethod, cardDetails })
      clearCart()
      setStep("success")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to place order.",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }

  useEffect(() => {
    if (!user && items.length > 0) {
      toast({
        title: "Login Required",
        description: "Please login or register to proceed with checkout.",
        variant: "destructive",
      })
      router.push("/login?redirect=/checkout")
    }
  }, [user, items.length, router, toast])

  // Show login required message if not authenticated
  if (!user && items.length > 0) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <CartDrawer />
        <main className="flex-1 flex items-center justify-center">
          <Card className="max-w-md mx-4">
            <CardContent className="pt-6">
              <div className="text-center">
                <AlertCircle className="h-12 w-12 text-warning mx-auto mb-4" />
                <h2 className="text-xl font-semibold mb-2">Login Required</h2>
                <p className="text-muted-foreground mb-6">
                  Please login or create an account to proceed with your purchase.
                </p>
                <div className="flex flex-col gap-3">
                  <Button asChild>
                    <Link href="/login?redirect=/checkout">Login</Link>
                  </Button>
                  <Button variant="outline" asChild className="bg-transparent">
                    <Link href="/register?redirect=/checkout">Create Account</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  if (items.length === 0 && step !== "success") {
    router.push("/cart")
    return null
  }

  if (step === "success") {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <CartDrawer />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center max-w-md px-4">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-success/20 p-4">
                <CheckCircle className="h-16 w-16 text-success" />
              </div>
            </div>
            <h1 className="text-2xl font-bold mb-2">Order Placed Successfully!</h1>
            <p className="text-muted-foreground mb-6">
              Thank you for your order. We have sent a confirmation email to {shippingAddress.email}. Your order will be
              delivered within 1-3 business days.
            </p>
            <div className="flex flex-col gap-3">
              <Button asChild>
                <Link href="/orders">View My Orders</Link>
              </Button>
              <Button variant="outline" asChild className="bg-transparent">
                <Link href="/products">Continue Shopping</Link>
              </Button>
            </div>
          </div>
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
        <div className="mx-auto max-w-7xl px-4 py-8">
          {/* Progress steps */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-4">
              {["shipping", "payment", "review"].map((s, i) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                      step === s
                        ? "bg-primary text-primary-foreground"
                        : ["shipping", "payment", "review"].indexOf(step) > i
                          ? "bg-success text-success-foreground"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {["shipping", "payment", "review"].indexOf(step) > i ? <CheckCircle className="h-5 w-5" /> : i + 1}
                  </div>
                  <span className={`ml-2 hidden text-sm sm:inline ${step === s ? "font-medium" : ""}`}>
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </span>
                  {i < 2 && <div className="mx-4 h-px w-8 bg-border sm:w-16" />}
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main content */}
            <div className="lg:col-span-2">
              {step === "shipping" && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Truck className="h-5 w-5" />
                      Shipping Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleShippingSubmit} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name</Label>
                          <Input
                            id="firstName"
                            required
                            value={shippingAddress.firstName}
                            onChange={(e) => setShippingAddress((prev) => ({ ...prev, firstName: e.target.value }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name</Label>
                          <Input
                            id="lastName"
                            required
                            value={shippingAddress.lastName}
                            onChange={(e) => setShippingAddress((prev) => ({ ...prev, lastName: e.target.value }))}
                          />
                        </div>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            type="email"
                            required
                            value={shippingAddress.email}
                            onChange={(e) => setShippingAddress((prev) => ({ ...prev, email: e.target.value }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone</Label>
                          <Input
                            id="phone"
                            type="tel"
                            required
                            value={shippingAddress.phone}
                            onChange={(e) => setShippingAddress((prev) => ({ ...prev, phone: e.target.value }))}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="street">Street Address</Label>
                        <Input
                          id="street"
                          required
                          value={shippingAddress.street}
                          onChange={(e) => setShippingAddress((prev) => ({ ...prev, street: e.target.value }))}
                        />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div className="space-y-2">
                          <Label htmlFor="city">City</Label>
                          <Input
                            id="city"
                            required
                            value={shippingAddress.city}
                            onChange={(e) => setShippingAddress((prev) => ({ ...prev, city: e.target.value }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="state">State</Label>
                          <Input
                            id="state"
                            required
                            value={shippingAddress.state}
                            onChange={(e) => setShippingAddress((prev) => ({ ...prev, state: e.target.value }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="zipCode">ZIP Code</Label>
                          <Input
                            id="zipCode"
                            required
                            value={shippingAddress.zipCode}
                            onChange={(e) => setShippingAddress((prev) => ({ ...prev, zipCode: e.target.value }))}
                          />
                        </div>
                      </div>
                      <div className="flex justify-between pt-4">
                        <Button variant="outline" asChild className="bg-transparent">
                          <Link href="/cart">
                            <ChevronLeft className="mr-2 h-4 w-4" /> Back to Cart
                          </Link>
                        </Button>
                        <Button type="submit">Continue to Payment</Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              )}

              {step === "payment" && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5" />
                      Payment Method
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handlePaymentSubmit} className="space-y-6">
                      <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                        <div className="space-y-3">
                          <div className="flex items-center space-x-3 rounded-lg border border-border p-4">
                            <RadioGroupItem value="card" id="card" />
                            <Label htmlFor="card" className="flex-1 cursor-pointer">
                              <div className="flex items-center justify-between">
                                <span>Credit/Debit Card</span>
                                <div className="flex gap-2">
                                  <div className="h-6 w-10 rounded bg-muted"></div>
                                  <div className="h-6 w-10 rounded bg-muted"></div>
                                </div>
                              </div>
                            </Label>
                          </div>
                          <div className="flex items-center space-x-3 rounded-lg border border-border p-4">
                            <RadioGroupItem value="paypal" id="paypal" />
                            <Label htmlFor="paypal" className="flex-1 cursor-pointer">
                              PayPal
                            </Label>
                          </div>
                          <div className="flex items-center space-x-3 rounded-lg border border-border p-4">
                            <RadioGroupItem value="cod" id="cod" />
                            <Label htmlFor="cod" className="flex-1 cursor-pointer">
                              Cash on Delivery
                            </Label>
                          </div>
                        </div>
                      </RadioGroup>

                      {paymentMethod === "card" && (
                        <div className="space-y-4 rounded-lg border border-border p-4">
                          <div className="space-y-2">
                            <Label htmlFor="cardName">Name on Card</Label>
                            <Input
                              id="cardName"
                              required
                              value={cardDetails.name}
                              onChange={(e) => setCardDetails((prev) => ({ ...prev, name: e.target.value }))}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cardNumber">Card Number</Label>
                            <Input
                              id="cardNumber"
                              placeholder="1234 5678 9012 3456"
                              required
                              value={cardDetails.number}
                              onChange={(e) => setCardDetails((prev) => ({ ...prev, number: e.target.value }))}
                            />
                          </div>
                          <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-2">
                              <Label htmlFor="expiry">Expiry Date</Label>
                              <Input
                                id="expiry"
                                placeholder="MM/YY"
                                required
                                value={cardDetails.expiry}
                                onChange={(e) => setCardDetails((prev) => ({ ...prev, expiry: e.target.value }))}
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="cvc">CVC</Label>
                              <Input
                                id="cvc"
                                placeholder="123"
                                required
                                value={cardDetails.cvc}
                                onChange={(e) => setCardDetails((prev) => ({ ...prev, cvc: e.target.value }))}
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Lock className="h-4 w-4" />
                        Your payment information is encrypted and secure
                      </div>

                      <div className="flex justify-between pt-4">
                        <Button
                          type="button"
                          variant="outline"
                          className="bg-transparent"
                          onClick={() => setStep("shipping")}
                        >
                          <ChevronLeft className="mr-2 h-4 w-4" /> Back
                        </Button>
                        <Button type="submit">Review Order</Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              )}

              {step === "review" && (
                <Card>
                  <CardHeader>
                    <CardTitle>Review Your Order</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Shipping details */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium">Shipping Address</h3>
                        <Button variant="link" className="h-auto p-0" onClick={() => setStep("shipping")}>
                          Edit
                        </Button>
                      </div>
                      <div className="rounded-lg bg-muted/50 p-4 text-sm">
                        <p className="font-medium">
                          {shippingAddress.firstName} {shippingAddress.lastName}
                        </p>
                        <p>{shippingAddress.street}</p>
                        <p>
                          {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}
                        </p>
                        <p>{shippingAddress.email}</p>
                        <p>{shippingAddress.phone}</p>
                      </div>
                    </div>

                    {/* Payment method */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-medium">Payment Method</h3>
                        <Button variant="link" className="h-auto p-0" onClick={() => setStep("payment")}>
                          Edit
                        </Button>
                      </div>
                      <div className="rounded-lg bg-muted/50 p-4 text-sm">
                        <p>
                          {paymentMethod === "card"
                            ? `Credit Card ending in ${cardDetails.number.slice(-4) || "****"}`
                            : paymentMethod === "paypal"
                              ? "PayPal"
                              : "Cash on Delivery"}
                        </p>
                      </div>
                    </div>

                    {/* Items */}
                    <div>
                      <h3 className="font-medium mb-2">Order Items</h3>
                      <div className="space-y-3">
                        {items.map((item) => (
                          <div key={item.product.id} className="flex items-center gap-4 rounded-lg bg-muted/50 p-3">
                            <div className="relative h-16 w-16 overflow-hidden rounded-md bg-background">
                              <Image
                                src={item.product.images[0] || "/placeholder.svg"}
                                alt={item.product.name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-sm">{item.product.name}</p>
                              <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                            </div>
                            <p className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between pt-4">
                      <Button variant="outline" onClick={() => setStep("payment")} className="bg-transparent">
                        <ChevronLeft className="mr-2 h-4 w-4" /> Back
                      </Button>
                      <Button onClick={handlePlaceOrder} disabled={isProcessing}>
                        {isProcessing ? "Processing..." : `Place Order - $${total.toFixed(2)}`}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Order summary sidebar */}
            {step !== "success" && (
              <div>
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={item.product.id} className="flex justify-between text-sm">
                          <span>
                            {item.product.name} x {item.quantity}
                          </span>
                          <span>${(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span>${totalPrice.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Shipping</span>
                        <span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Tax</span>
                        <span>${tax.toFixed(2)}</span>
                      </div>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
