"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"
import type { CartItem } from "./cart-context"

export interface ShippingAddress {
  firstName: string
  lastName: string
  email: string
  phone: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface Order {
  id: string
  items: CartItem[]
  shippingAddress: ShippingAddress
  paymentMethod: string
  subtotal: number
  shipping: number
  tax: number
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  createdAt: string
  estimatedDelivery: string
  trackingNumber?: string
}

interface OrderContextType {
  orders: Order[]
  currentOrder: Order | null
  createOrder: (
    items: CartItem[],
    shippingAddress: ShippingAddress,
    paymentMethod: string,
    subtotal: number,
  ) => Promise<Order>
  getOrderById: (id: string) => Order | undefined
  cancelOrder: (id: string) => Promise<boolean>
}

const OrderContext = createContext<OrderContextType | undefined>(undefined)

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([])
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null)

  const createOrder = useCallback(
    async (items: CartItem[], shippingAddress: ShippingAddress, paymentMethod: string, subtotal: number) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const shipping = subtotal >= 50 ? 0 : 5.99
      const tax = subtotal * 0.08 // 8% tax
      const total = subtotal + shipping + tax

      const newOrder: Order = {
        id: `ORD-${Date.now()}`,
        items,
        shippingAddress,
        paymentMethod,
        subtotal,
        shipping,
        tax,
        total,
        status: "processing",
        createdAt: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days from now
        trackingNumber: `TRK${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      }

      setOrders((prev) => [newOrder, ...prev])
      setCurrentOrder(newOrder)
      return newOrder
    },
    [],
  )

  const getOrderById = useCallback(
    (id: string) => {
      return orders.find((order) => order.id === id)
    },
    [orders],
  )

  const cancelOrder = useCallback(async (id: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setOrders((prev) => prev.map((order) => (order.id === id ? { ...order, status: "cancelled" as const } : order)))
    return true
  }, [])

  return (
    <OrderContext.Provider
      value={{
        orders,
        currentOrder,
        createOrder,
        getOrderById,
        cancelOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  )
}

export function useOrders() {
  const context = useContext(OrderContext)
  if (context === undefined) {
    throw new Error("useOrders must be used within an OrderProvider")
  }
  return context
}
