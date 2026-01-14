"use client"

import type React from "react"

import { useState } from "react"
import { Bell, Check, CheckCheck, Trash2, Package, Truck, AlertTriangle, Tag, User, Store } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useNotifications, type Notification } from "@/context/notification-context"
import { formatDistanceToNow } from "date-fns"

const notificationIcons: Record<string, React.ReactNode> = {
  order: <Package className="h-4 w-4" />,
  delivery: <Truck className="h-4 w-4" />,
  emergency: <AlertTriangle className="h-4 w-4" />,
  promotion: <Tag className="h-4 w-4" />,
  system: <Bell className="h-4 w-4" />,
  user: <User className="h-4 w-4" />,
  vendor: <Store className="h-4 w-4" />,
}

const priorityColors: Record<string, string> = {
  low: "bg-muted",
  medium: "bg-blue-100 dark:bg-blue-900/30",
  high: "bg-amber-100 dark:bg-amber-900/30",
  urgent: "bg-red-100 dark:bg-red-900/30",
}

function NotificationItem({
  notification,
  onMarkRead,
  onDelete,
}: {
  notification: Notification
  onMarkRead: (id: string) => void
  onDelete: (id: string) => void
}) {
  return (
    <div
      className={`flex items-start gap-3 p-3 border-b last:border-0 ${
        notification.read ? "bg-background" : priorityColors[notification.priority]
      }`}
    >
      <div
        className={`p-2 rounded-full ${
          notification.priority === "urgent"
            ? "bg-red-500 text-white"
            : notification.priority === "high"
              ? "bg-amber-500 text-white"
              : "bg-primary/10 text-primary"
        }`}
      >
        {notificationIcons[notification.type]}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className={`text-sm font-medium ${notification.read ? "text-muted-foreground" : "text-foreground"}`}>
            {notification.title}
          </p>
          {notification.priority === "urgent" && (
            <Badge variant="destructive" className="text-xs">
              Urgent
            </Badge>
          )}
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2">{notification.message}</p>
        <p className="text-xs text-muted-foreground mt-1">
          {formatDistanceToNow(notification.createdAt, { addSuffix: true })}
        </p>
      </div>
      <div className="flex items-center gap-1">
        {!notification.read && (
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onMarkRead(notification.id)}>
            <Check className="h-3 w-3" />
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground hover:text-destructive"
          onClick={() => onDelete(notification.id)}
        >
          <Trash2 className="h-3 w-3" />
        </Button>
      </div>
    </div>
  )
}

export function NotificationCenter() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } = useNotifications()
  const [open, setOpen] = useState(false)

  const orderNotifications = notifications.filter((n) => n.type === "order" || n.type === "delivery")
  const promoNotifications = notifications.filter((n) => n.type === "promotion")
  const systemNotifications = notifications.filter(
    (n) => n.type === "system" || n.type === "user" || n.type === "vendor",
  )

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
              {unreadCount > 9 ? "9+" : unreadCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 md:w-96 p-0">
        <div className="flex items-center justify-between p-3 border-b">
          <h3 className="font-semibold">Notifications</h3>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" className="text-xs h-7" onClick={markAllAsRead}>
              <CheckCheck className="h-3 w-3 mr-1" />
              Mark all read
            </Button>
          )}
        </div>
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="w-full grid grid-cols-4 h-9 rounded-none border-b">
            <TabsTrigger value="all" className="text-xs">
              All
            </TabsTrigger>
            <TabsTrigger value="orders" className="text-xs">
              Orders
            </TabsTrigger>
            <TabsTrigger value="promos" className="text-xs">
              Promos
            </TabsTrigger>
            <TabsTrigger value="system" className="text-xs">
              System
            </TabsTrigger>
          </TabsList>
          <ScrollArea className="h-[300px]">
            <TabsContent value="all" className="m-0">
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                  <Bell className="h-8 w-8 mb-2 opacity-50" />
                  <p className="text-sm">No notifications</p>
                </div>
              ) : (
                notifications.map((n) => (
                  <NotificationItem key={n.id} notification={n} onMarkRead={markAsRead} onDelete={deleteNotification} />
                ))
              )}
            </TabsContent>
            <TabsContent value="orders" className="m-0">
              {orderNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                  <Package className="h-8 w-8 mb-2 opacity-50" />
                  <p className="text-sm">No order notifications</p>
                </div>
              ) : (
                orderNotifications.map((n) => (
                  <NotificationItem key={n.id} notification={n} onMarkRead={markAsRead} onDelete={deleteNotification} />
                ))
              )}
            </TabsContent>
            <TabsContent value="promos" className="m-0">
              {promoNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                  <Tag className="h-8 w-8 mb-2 opacity-50" />
                  <p className="text-sm">No promotions</p>
                </div>
              ) : (
                promoNotifications.map((n) => (
                  <NotificationItem key={n.id} notification={n} onMarkRead={markAsRead} onDelete={deleteNotification} />
                ))
              )}
            </TabsContent>
            <TabsContent value="system" className="m-0">
              {systemNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                  <Bell className="h-8 w-8 mb-2 opacity-50" />
                  <p className="text-sm">No system notifications</p>
                </div>
              ) : (
                systemNotifications.map((n) => (
                  <NotificationItem key={n.id} notification={n} onMarkRead={markAsRead} onDelete={deleteNotification} />
                ))
              )}
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
