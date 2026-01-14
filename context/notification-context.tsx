"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"

export type NotificationType = "order" | "delivery" | "promo" | "system" | "emergency"
export type NotificationChannel = "push" | "email" | "sms" | "in_app"

export interface Notification {
  id: string
  userId: string
  userRole: "customer" | "vendor" | "rider" | "admin"
  type: NotificationType
  title: string
  message: string
  channels: NotificationChannel[]
  isRead: boolean
  priority: "low" | "normal" | "high" | "urgent"
  actionUrl?: string
  metadata?: Record<string, unknown>
  createdAt: string
  readAt?: string
}

export interface NotificationPreference {
  userId: string
  orderUpdates: { push: boolean; email: boolean; sms: boolean }
  deliveryUpdates: { push: boolean; email: boolean; sms: boolean }
  promotions: { push: boolean; email: boolean; sms: boolean }
  emergencyAlerts: { push: boolean; email: boolean; sms: boolean }
}

interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  preferences: NotificationPreference | null
  sendNotification: (notification: Omit<Notification, "id" | "createdAt" | "isRead">) => Promise<Notification>
  markAsRead: (id: string) => Promise<boolean>
  markAllAsRead: (userId: string) => Promise<boolean>
  deleteNotification: (id: string) => Promise<boolean>
  getUserNotifications: (userId: string) => Notification[]
  updatePreferences: (prefs: NotificationPreference) => Promise<boolean>
  sendBulkNotification: (
    userIds: string[],
    notification: Omit<Notification, "id" | "createdAt" | "isRead" | "userId">,
  ) => Promise<boolean>
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

const initialNotifications: Notification[] = [
  {
    id: "notif-1",
    userId: "user-1",
    userRole: "customer",
    type: "order",
    title: "Order Confirmed",
    message: "Your order #ORD-1001 has been confirmed and is being prepared.",
    channels: ["push", "email"],
    isRead: false,
    priority: "normal",
    actionUrl: "/orders/ORD-1001",
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
  },
  {
    id: "notif-2",
    userId: "rider-1",
    userRole: "rider",
    type: "delivery",
    title: "New Delivery Request",
    message: "Emergency delivery available near your location. Distance: 0.5km",
    channels: ["push", "sms"],
    isRead: false,
    priority: "urgent",
    actionUrl: "/rider/deliveries",
    createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
  },
  {
    id: "notif-3",
    userId: "vendor-1",
    userRole: "vendor",
    type: "order",
    title: "New Order Received",
    message: "You have received a new emergency order #ORD-1003. Please prepare immediately.",
    channels: ["push", "email", "sms"],
    isRead: false,
    priority: "urgent",
    actionUrl: "/vendor/orders",
    createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
  },
]

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)
  const [preferences, setPreferences] = useState<NotificationPreference | null>(null)

  const unreadCount = notifications.filter((n) => !n.isRead).length

  const sendNotification = useCallback(async (notificationData: Omit<Notification, "id" | "createdAt" | "isRead">) => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    const newNotification: Notification = {
      ...notificationData,
      id: `notif-${Date.now()}`,
      isRead: false,
      createdAt: new Date().toISOString(),
    }
    setNotifications((prev) => [newNotification, ...prev])
    return newNotification
  }, [])

  const markAsRead = useCallback(async (id: string) => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true, readAt: new Date().toISOString() } : n)),
    )
    return true
  }, [])

  const markAllAsRead = useCallback(async (userId: string) => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    setNotifications((prev) =>
      prev.map((n) =>
        n.userId === userId && !n.isRead ? { ...n, isRead: true, readAt: new Date().toISOString() } : n,
      ),
    )
    return true
  }, [])

  const deleteNotification = useCallback(async (id: string) => {
    await new Promise((resolve) => setTimeout(resolve, 200))
    setNotifications((prev) => prev.filter((n) => n.id !== id))
    return true
  }, [])

  const getUserNotifications = useCallback(
    (userId: string) => {
      return notifications.filter((n) => n.userId === userId)
    },
    [notifications],
  )

  const updatePreferences = useCallback(async (prefs: NotificationPreference) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setPreferences(prefs)
    return true
  }, [])

  const sendBulkNotification = useCallback(
    async (userIds: string[], notificationData: Omit<Notification, "id" | "createdAt" | "isRead" | "userId">) => {
      await new Promise((resolve) => setTimeout(resolve, 500))
      const newNotifications = userIds.map((userId) => ({
        ...notificationData,
        id: `notif-${Date.now()}-${userId}`,
        userId,
        isRead: false,
        createdAt: new Date().toISOString(),
      }))
      setNotifications((prev) => [...newNotifications, ...prev])
      return true
    },
    [],
  )

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        preferences,
        sendNotification,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        getUserNotifications,
        updatePreferences,
        sendBulkNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error("useNotifications must be used within a NotificationProvider")
  }
  return context
}
