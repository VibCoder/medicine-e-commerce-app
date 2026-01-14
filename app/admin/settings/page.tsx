"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Store, CreditCard, Truck, Bell } from "lucide-react"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/context/auth-context"
import { useToast } from "@/hooks/use-toast"

export default function AdminSettingsPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  // Store settings
  const [storeSettings, setStoreSettings] = useState({
    name: "MedCare Pharmacy",
    email: "contact@medcare.com",
    phone: "+1 (555) 123-4567",
    address: "123 Health Street, Medical City, MC 12345",
    description: "Your trusted online pharmacy for all healthcare needs.",
    currency: "USD",
    timezone: "America/New_York",
  })

  // Payment settings
  const [paymentSettings, setPaymentSettings] = useState({
    stripeEnabled: true,
    paypalEnabled: true,
    codEnabled: true,
    stripeKey: "sk_test_****",
    paypalClientId: "****",
  })

  // Shipping settings
  const [shippingSettings, setShippingSettings] = useState({
    freeShippingThreshold: 50,
    standardRate: 5.99,
    expressRate: 12.99,
    enableInternational: false,
  })

  // Notification settings
  const [notificationSettings, setNotificationSettings] = useState({
    orderConfirmation: true,
    orderShipped: true,
    lowStock: true,
    newCustomer: false,
  })

  useEffect(() => {
    if (!user || user.role !== "admin") {
      router.push("/login")
    }
  }, [user, router])

  if (!user || user.role !== "admin") {
    return null
  }

  const handleSaveStore = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    toast({
      title: "Settings Saved",
      description: "Store settings have been updated successfully.",
    })
    setIsLoading(false)
  }

  const handleSavePayment = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    toast({
      title: "Settings Saved",
      description: "Payment settings have been updated successfully.",
    })
    setIsLoading(false)
  }

  const handleSaveShipping = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    toast({
      title: "Settings Saved",
      description: "Shipping settings have been updated successfully.",
    })
    setIsLoading(false)
  }

  const handleSaveNotifications = async () => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    toast({
      title: "Settings Saved",
      description: "Notification settings have been updated successfully.",
    })
    setIsLoading(false)
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Manage your store settings and preferences</p>
        </div>

        <Tabs defaultValue="store" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="store">Store</TabsTrigger>
            <TabsTrigger value="payment">Payment</TabsTrigger>
            <TabsTrigger value="shipping">Shipping</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          <TabsContent value="store">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Store className="h-5 w-5" />
                  Store Information
                </CardTitle>
                <CardDescription>Basic information about your store</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="storeName">Store Name</Label>
                    <Input
                      id="storeName"
                      value={storeSettings.name}
                      onChange={(e) => setStoreSettings((prev) => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="storeEmail">Email</Label>
                    <Input
                      id="storeEmail"
                      type="email"
                      value={storeSettings.email}
                      onChange={(e) => setStoreSettings((prev) => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="storePhone">Phone</Label>
                    <Input
                      id="storePhone"
                      value={storeSettings.phone}
                      onChange={(e) => setStoreSettings((prev) => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <Select
                      value={storeSettings.currency}
                      onValueChange={(value) => setStoreSettings((prev) => ({ ...prev, currency: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                        <SelectItem value="GBP">GBP (£)</SelectItem>
                        <SelectItem value="INR">INR (₹)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="storeAddress">Address</Label>
                  <Input
                    id="storeAddress"
                    value={storeSettings.address}
                    onChange={(e) => setStoreSettings((prev) => ({ ...prev, address: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="storeDescription">Description</Label>
                  <Textarea
                    id="storeDescription"
                    rows={3}
                    value={storeSettings.description}
                    onChange={(e) => setStoreSettings((prev) => ({ ...prev, description: e.target.value }))}
                  />
                </div>
                <Button onClick={handleSaveStore} disabled={isLoading}>
                  {isLoading ? "Saving..." : "Save Changes"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payment">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Methods
                </CardTitle>
                <CardDescription>Configure payment gateways and options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Stripe</p>
                    <p className="text-sm text-muted-foreground">Accept credit/debit cards via Stripe</p>
                  </div>
                  <Switch
                    checked={paymentSettings.stripeEnabled}
                    onCheckedChange={(checked) => setPaymentSettings((prev) => ({ ...prev, stripeEnabled: checked }))}
                  />
                </div>
                {paymentSettings.stripeEnabled && (
                  <div className="ml-4 space-y-2">
                    <Label htmlFor="stripeKey">Stripe Secret Key</Label>
                    <Input
                      id="stripeKey"
                      type="password"
                      value={paymentSettings.stripeKey}
                      onChange={(e) => setPaymentSettings((prev) => ({ ...prev, stripeKey: e.target.value }))}
                    />
                  </div>
                )}
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">PayPal</p>
                    <p className="text-sm text-muted-foreground">Accept payments via PayPal</p>
                  </div>
                  <Switch
                    checked={paymentSettings.paypalEnabled}
                    onCheckedChange={(checked) => setPaymentSettings((prev) => ({ ...prev, paypalEnabled: checked }))}
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Cash on Delivery</p>
                    <p className="text-sm text-muted-foreground">Allow customers to pay on delivery</p>
                  </div>
                  <Switch
                    checked={paymentSettings.codEnabled}
                    onCheckedChange={(checked) => setPaymentSettings((prev) => ({ ...prev, codEnabled: checked }))}
                  />
                </div>
                <Button onClick={handleSavePayment} disabled={isLoading}>
                  {isLoading ? "Saving..." : "Save Changes"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="shipping">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Shipping Options
                </CardTitle>
                <CardDescription>Configure shipping rates and options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="freeThreshold">Free Shipping Threshold ($)</Label>
                    <Input
                      id="freeThreshold"
                      type="number"
                      value={shippingSettings.freeShippingThreshold}
                      onChange={(e) =>
                        setShippingSettings((prev) => ({ ...prev, freeShippingThreshold: Number(e.target.value) }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="standardRate">Standard Rate ($)</Label>
                    <Input
                      id="standardRate"
                      type="number"
                      step="0.01"
                      value={shippingSettings.standardRate}
                      onChange={(e) =>
                        setShippingSettings((prev) => ({ ...prev, standardRate: Number(e.target.value) }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expressRate">Express Rate ($)</Label>
                    <Input
                      id="expressRate"
                      type="number"
                      step="0.01"
                      value={shippingSettings.expressRate}
                      onChange={(e) =>
                        setShippingSettings((prev) => ({ ...prev, expressRate: Number(e.target.value) }))
                      }
                    />
                  </div>
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">International Shipping</p>
                    <p className="text-sm text-muted-foreground">Enable shipping to international addresses</p>
                  </div>
                  <Switch
                    checked={shippingSettings.enableInternational}
                    onCheckedChange={(checked) =>
                      setShippingSettings((prev) => ({ ...prev, enableInternational: checked }))
                    }
                  />
                </div>
                <Button onClick={handleSaveShipping} disabled={isLoading}>
                  {isLoading ? "Saving..." : "Save Changes"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Email Notifications
                </CardTitle>
                <CardDescription>Configure which notifications you receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Order Confirmation</p>
                    <p className="text-sm text-muted-foreground">Get notified when a new order is placed</p>
                  </div>
                  <Switch
                    checked={notificationSettings.orderConfirmation}
                    onCheckedChange={(checked) =>
                      setNotificationSettings((prev) => ({ ...prev, orderConfirmation: checked }))
                    }
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Order Shipped</p>
                    <p className="text-sm text-muted-foreground">Get notified when an order is shipped</p>
                  </div>
                  <Switch
                    checked={notificationSettings.orderShipped}
                    onCheckedChange={(checked) =>
                      setNotificationSettings((prev) => ({ ...prev, orderShipped: checked }))
                    }
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Low Stock Alert</p>
                    <p className="text-sm text-muted-foreground">Get notified when products are running low</p>
                  </div>
                  <Switch
                    checked={notificationSettings.lowStock}
                    onCheckedChange={(checked) => setNotificationSettings((prev) => ({ ...prev, lowStock: checked }))}
                  />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">New Customer</p>
                    <p className="text-sm text-muted-foreground">Get notified when a new customer registers</p>
                  </div>
                  <Switch
                    checked={notificationSettings.newCustomer}
                    onCheckedChange={(checked) =>
                      setNotificationSettings((prev) => ({ ...prev, newCustomer: checked }))
                    }
                  />
                </div>
                <Button onClick={handleSaveNotifications} disabled={isLoading}>
                  {isLoading ? "Saving..." : "Save Changes"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
