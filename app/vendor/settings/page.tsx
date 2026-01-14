"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Building2, MapPin, Phone, Mail, Clock, Save } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { VendorLayout } from "@/components/vendor/vendor-layout"
import { useAuth } from "@/context/auth-context"
import { useToast } from "@/hooks/use-toast"

export default function VendorSettingsPage() {
  const router = useRouter()
  const { user, updateProfile } = useAuth()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [settings, setSettings] = useState({
    shopName: user?.shopName || "",
    shopAddress: user?.shopAddress || "",
    phone: user?.phone || "",
    email: user?.email || "",
    description: "Your trusted neighborhood pharmacy with 24/7 service.",
    openTime: "08:00",
    closeTime: "22:00",
    acceptEmergencyOrders: true,
    acceptFastDelivery: true,
    minOrderAmount: 10,
    deliveryRadius: 5,
    autoAcceptOrders: false,
  })

  useEffect(() => {
    if (!user || user.role !== "vendor") {
      router.push("/login?redirect=/vendor")
    }
  }, [user, router])

  const handleSave = async () => {
    setIsLoading(true)
    await updateProfile({
      shopName: settings.shopName,
      shopAddress: settings.shopAddress,
      phone: settings.phone,
    })
    setIsLoading(false)
    toast({ title: "Settings saved successfully" })
  }

  if (!user || user.role !== "vendor") return null

  return (
    <VendorLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Store Settings</h1>
          <p className="text-muted-foreground">Manage your store information and preferences</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Store Information
              </CardTitle>
              <CardDescription>Basic information about your pharmacy</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Store Name</Label>
                <Input
                  value={settings.shopName}
                  onChange={(e) => setSettings({ ...settings, shopName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  value={settings.description}
                  onChange={(e) => setSettings({ ...settings, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Address
                </Label>
                <Input
                  value={settings.shopAddress}
                  onChange={(e) => setSettings({ ...settings, shopAddress: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    Phone
                  </Label>
                  <Input value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    Email
                  </Label>
                  <Input
                    type="email"
                    value={settings.email}
                    onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Operating Hours
              </CardTitle>
              <CardDescription>Set your store operating hours</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Opening Time</Label>
                  <Input
                    type="time"
                    value={settings.openTime}
                    onChange={(e) => setSettings({ ...settings, openTime: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Closing Time</Label>
                  <Input
                    type="time"
                    value={settings.closeTime}
                    onChange={(e) => setSettings({ ...settings, closeTime: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Delivery Settings</CardTitle>
              <CardDescription>Configure delivery options for your store</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Accept Emergency Orders</Label>
                  <p className="text-xs text-muted-foreground">Allow customers to place emergency orders</p>
                </div>
                <Switch
                  checked={settings.acceptEmergencyOrders}
                  onCheckedChange={(checked) => setSettings({ ...settings, acceptEmergencyOrders: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Accept Fast Delivery</Label>
                  <p className="text-xs text-muted-foreground">Offer 15-20 minute delivery within 1.5km</p>
                </div>
                <Switch
                  checked={settings.acceptFastDelivery}
                  onCheckedChange={(checked) => setSettings({ ...settings, acceptFastDelivery: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Auto-accept Orders</Label>
                  <p className="text-xs text-muted-foreground">Automatically confirm incoming orders</p>
                </div>
                <Switch
                  checked={settings.autoAcceptOrders}
                  onCheckedChange={(checked) => setSettings({ ...settings, autoAcceptOrders: checked })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="space-y-2">
                  <Label>Min. Order Amount ($)</Label>
                  <Input
                    type="number"
                    value={settings.minOrderAmount}
                    onChange={(e) => setSettings({ ...settings, minOrderAmount: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Delivery Radius (km)</Label>
                  <Input
                    type="number"
                    value={settings.deliveryRadius}
                    onChange={(e) => setSettings({ ...settings, deliveryRadius: Number(e.target.value) })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end">
          <Button onClick={handleSave} disabled={isLoading}>
            <Save className="mr-2 h-4 w-4" />
            {isLoading ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </div>
    </VendorLayout>
  )
}
