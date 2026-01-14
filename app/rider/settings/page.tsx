"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { User, Phone, Mail, Truck, Save, Bell } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RiderLayout } from "@/components/rider/rider-layout"
import { useAuth } from "@/context/auth-context"
import { useRider } from "@/context/rider-context"
import { useToast } from "@/hooks/use-toast"

export default function RiderSettingsPage() {
  const router = useRouter()
  const { user, updateProfile } = useAuth()
  const { riders, updateRider } = useRider()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const currentRider = riders.find((r) => r.email === user?.email)

  const [settings, setSettings] = useState({
    name: user?.name || "",
    phone: user?.phone || "",
    email: user?.email || "",
    vehicleType: currentRider?.vehicleType || "Motorcycle",
    vehicleNumber: currentRider?.vehicleNumber || "",
    acceptEmergency: true,
    acceptFast: true,
    maxDistance: 10,
    pushNotifications: true,
    smsNotifications: true,
    soundAlerts: true,
  })

  useEffect(() => {
    if (!user || user.role !== "rider") {
      router.push("/login?redirect=/rider")
    }
  }, [user, router])

  const handleSave = async () => {
    setIsLoading(true)
    await updateProfile({
      name: settings.name,
      phone: settings.phone,
    })
    if (currentRider) {
      await updateRider(currentRider.id, {
        name: settings.name,
        phone: settings.phone,
        vehicleType: settings.vehicleType as "Motorcycle" | "Bicycle" | "Car" | "Scooter",
        vehicleNumber: settings.vehicleNumber,
      })
    }
    setIsLoading(false)
    toast({ title: "Settings saved successfully" })
  }

  if (!user || user.role !== "rider") return null

  return (
    <RiderLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Personal Information
              </CardTitle>
              <CardDescription>Your basic account details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input value={settings.name} onChange={(e) => setSettings({ ...settings, name: e.target.value })} />
              </div>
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
                <Input type="email" value={settings.email} disabled className="bg-muted" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                Vehicle Information
              </CardTitle>
              <CardDescription>Your delivery vehicle details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Vehicle Type</Label>
                <Select
                  value={settings.vehicleType}
                  onValueChange={(v) => setSettings({ ...settings, vehicleType: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Motorcycle">Motorcycle</SelectItem>
                    <SelectItem value="Scooter">Scooter</SelectItem>
                    <SelectItem value="Bicycle">Bicycle</SelectItem>
                    <SelectItem value="Car">Car</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Vehicle Number</Label>
                <Input
                  value={settings.vehicleNumber}
                  onChange={(e) => setSettings({ ...settings, vehicleNumber: e.target.value })}
                  placeholder="NYC-1234"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Delivery Preferences</CardTitle>
              <CardDescription>Configure what types of deliveries you accept</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Accept Emergency Orders</Label>
                  <p className="text-xs text-muted-foreground">Urgent deliveries with 2x bonus</p>
                </div>
                <Switch
                  checked={settings.acceptEmergency}
                  onCheckedChange={(checked) => setSettings({ ...settings, acceptEmergency: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Accept Fast Delivery</Label>
                  <p className="text-xs text-muted-foreground">15-20 min deliveries with 1.5x bonus</p>
                </div>
                <Switch
                  checked={settings.acceptFast}
                  onCheckedChange={(checked) => setSettings({ ...settings, acceptFast: checked })}
                />
              </div>
              <div className="space-y-2 pt-2">
                <Label>Max Delivery Distance (km)</Label>
                <Input
                  type="number"
                  value={settings.maxDistance}
                  onChange={(e) => setSettings({ ...settings, maxDistance: Number(e.target.value) })}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notifications
              </CardTitle>
              <CardDescription>Manage how you receive alerts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label>Push Notifications</Label>
                  <p className="text-xs text-muted-foreground">Receive app notifications</p>
                </div>
                <Switch
                  checked={settings.pushNotifications}
                  onCheckedChange={(checked) => setSettings({ ...settings, pushNotifications: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>SMS Notifications</Label>
                  <p className="text-xs text-muted-foreground">Receive text message alerts</p>
                </div>
                <Switch
                  checked={settings.smsNotifications}
                  onCheckedChange={(checked) => setSettings({ ...settings, smsNotifications: checked })}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label>Sound Alerts</Label>
                  <p className="text-xs text-muted-foreground">Play sound for new orders</p>
                </div>
                <Switch
                  checked={settings.soundAlerts}
                  onCheckedChange={(checked) => setSettings({ ...settings, soundAlerts: checked })}
                />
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
    </RiderLayout>
  )
}
