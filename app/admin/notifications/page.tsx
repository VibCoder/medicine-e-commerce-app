"use client"

import { useState } from "react"
import AdminLayout from "@/components/admin/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Send, Mail, MessageSquare, Smartphone, AlertTriangle, CheckCircle } from "lucide-react"
import { useNotifications } from "@/context/notification-context"
import { toast } from "sonner"

const notificationTemplates = [
  { id: "order_confirmed", name: "Order Confirmed", type: "order", channels: ["push", "email", "sms"] },
  { id: "order_shipped", name: "Order Shipped", type: "delivery", channels: ["push", "email"] },
  { id: "order_delivered", name: "Order Delivered", type: "delivery", channels: ["push", "email", "sms"] },
  { id: "emergency_order", name: "Emergency Order Alert", type: "emergency", channels: ["push", "sms"] },
  { id: "new_promotion", name: "New Promotion", type: "promotion", channels: ["push", "email"] },
  { id: "vendor_approval", name: "Vendor Approval", type: "vendor", channels: ["email"] },
  { id: "rider_assigned", name: "Rider Assigned", type: "delivery", channels: ["push", "sms"] },
]

const recentNotifications = [
  { id: 1, title: "Order #ORD-001 Delivered", type: "delivery", recipients: 1, sent: "2 min ago", status: "delivered" },
  { id: 2, title: "Flash Sale: 20% Off", type: "promotion", recipients: 1250, sent: "1 hour ago", status: "delivered" },
  {
    id: 3,
    title: "Emergency Order Alert",
    type: "emergency",
    recipients: 15,
    sent: "3 hours ago",
    status: "delivered",
  },
  { id: 4, title: "New Vendor Registration", type: "vendor", recipients: 5, sent: "5 hours ago", status: "delivered" },
]

export default function AdminNotificationsPage() {
  const { addNotification, settings, updateSettings } = useNotifications()
  const [sending, setSending] = useState(false)
  const [newNotification, setNewNotification] = useState({
    title: "",
    message: "",
    type: "system" as const,
    priority: "medium" as const,
    targetAudience: "all",
    channels: { push: true, email: false, sms: false },
  })

  const handleSendNotification = async () => {
    if (!newNotification.title || !newNotification.message) {
      toast.error("Please fill in all required fields")
      return
    }

    setSending(true)

    // Simulate sending notification
    await new Promise((resolve) => setTimeout(resolve, 1500))

    addNotification({
      title: newNotification.title,
      message: newNotification.message,
      type: newNotification.type,
      priority: newNotification.priority,
      channels: Object.entries(newNotification.channels)
        .filter(([, enabled]) => enabled)
        .map(([channel]) => channel) as ("push" | "email" | "sms")[],
    })

    toast.success("Notification sent successfully!")
    setNewNotification({
      title: "",
      message: "",
      type: "system",
      priority: "medium",
      targetAudience: "all",
      channels: { push: true, email: false, sms: false },
    })
    setSending(false)
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Notifications Management</h1>
          <p className="text-muted-foreground">Send and manage notifications across all channels</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Smartphone className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">12,450</p>
                  <p className="text-xs text-muted-foreground">Push Notifications</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                  <Mail className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">8,320</p>
                  <p className="text-xs text-muted-foreground">Emails Sent</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <MessageSquare className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">3,210</p>
                  <p className="text-xs text-muted-foreground">SMS Sent</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold">45</p>
                  <p className="text-xs text-muted-foreground">Emergency Alerts</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="send" className="space-y-4">
          <TabsList>
            <TabsTrigger value="send">Send Notification</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="send">
            <Card>
              <CardHeader>
                <CardTitle>Send New Notification</CardTitle>
                <CardDescription>Create and send notifications to users, vendors, or riders</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Title</Label>
                    <Input
                      placeholder="Notification title"
                      value={newNotification.title}
                      onChange={(e) => setNewNotification({ ...newNotification, title: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Type</Label>
                    <Select
                      value={newNotification.type}
                      onValueChange={(value: any) => setNewNotification({ ...newNotification, type: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="system">System</SelectItem>
                        <SelectItem value="order">Order</SelectItem>
                        <SelectItem value="delivery">Delivery</SelectItem>
                        <SelectItem value="promotion">Promotion</SelectItem>
                        <SelectItem value="emergency">Emergency</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Message</Label>
                  <Textarea
                    placeholder="Notification message..."
                    rows={4}
                    value={newNotification.message}
                    onChange={(e) => setNewNotification({ ...newNotification, message: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Target Audience</Label>
                    <Select
                      value={newNotification.targetAudience}
                      onValueChange={(value) => setNewNotification({ ...newNotification, targetAudience: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Users</SelectItem>
                        <SelectItem value="customers">Customers Only</SelectItem>
                        <SelectItem value="vendors">Vendors Only</SelectItem>
                        <SelectItem value="riders">Riders Only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Priority</Label>
                    <Select
                      value={newNotification.priority}
                      onValueChange={(value: any) => setNewNotification({ ...newNotification, priority: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Notification Channels</Label>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={newNotification.channels.push}
                        onCheckedChange={(checked) =>
                          setNewNotification({
                            ...newNotification,
                            channels: { ...newNotification.channels, push: checked },
                          })
                        }
                      />
                      <Label className="font-normal">Push Notification</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={newNotification.channels.email}
                        onCheckedChange={(checked) =>
                          setNewNotification({
                            ...newNotification,
                            channels: { ...newNotification.channels, email: checked },
                          })
                        }
                      />
                      <Label className="font-normal">Email</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={newNotification.channels.sms}
                        onCheckedChange={(checked) =>
                          setNewNotification({
                            ...newNotification,
                            channels: { ...newNotification.channels, sms: checked },
                          })
                        }
                      />
                      <Label className="font-normal">SMS</Label>
                    </div>
                  </div>
                </div>

                <Button onClick={handleSendNotification} disabled={sending} className="w-full md:w-auto">
                  <Send className="h-4 w-4 mr-2" />
                  {sending ? "Sending..." : "Send Notification"}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="templates">
            <Card>
              <CardHeader>
                <CardTitle>Notification Templates</CardTitle>
                <CardDescription>Pre-configured notification templates for common events</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Template Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Channels</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {notificationTemplates.map((template) => (
                      <TableRow key={template.id}>
                        <TableCell className="font-medium">{template.name}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{template.type}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            {template.channels.map((channel) => (
                              <Badge key={channel} variant="secondary" className="text-xs">
                                {channel}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>Notification History</CardTitle>
                <CardDescription>Recent notifications sent through the system</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Recipients</TableHead>
                      <TableHead>Sent</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentNotifications.map((notification) => (
                      <TableRow key={notification.id}>
                        <TableCell className="font-medium">{notification.title}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{notification.type}</Badge>
                        </TableCell>
                        <TableCell>{notification.recipients.toLocaleString()}</TableCell>
                        <TableCell className="text-muted-foreground">{notification.sent}</TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            {notification.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Configure notification preferences and channels</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="font-medium">Channel Settings</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Smartphone className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Push Notifications</p>
                          <p className="text-sm text-muted-foreground">Send push notifications to mobile and web</p>
                        </div>
                      </div>
                      <Switch
                        checked={settings.pushEnabled}
                        onCheckedChange={(checked) => updateSettings({ pushEnabled: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <Mail className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">Email Notifications</p>
                          <p className="text-sm text-muted-foreground">Send email notifications for important events</p>
                        </div>
                      </div>
                      <Switch
                        checked={settings.emailEnabled}
                        onCheckedChange={(checked) => updateSettings({ emailEnabled: checked })}
                      />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <MessageSquare className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium">SMS Notifications</p>
                          <p className="text-sm text-muted-foreground">Send SMS for urgent and emergency alerts</p>
                        </div>
                      </div>
                      <Switch
                        checked={settings.smsEnabled}
                        onCheckedChange={(checked) => updateSettings({ smsEnabled: checked })}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium">Event Notifications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="text-sm">Order Status Updates</span>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="text-sm">Delivery Updates</span>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="text-sm">Emergency Alerts</span>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="text-sm">Promotional Messages</span>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="text-sm">Vendor Notifications</span>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <span className="text-sm">Rider Notifications</span>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>

                <Button>Save Settings</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  )
}
