"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"

export interface Rider {
  id: string
  name: string
  email: string
  phone: string
  vehicleType: "Motorcycle" | "Bicycle" | "Car" | "Scooter"
  vehicleNumber: string
  isOnline: boolean
  isAvailable: boolean
  currentLocation: { lat: number; lng: number }
  rating: number
  totalDeliveries: number
  earnings: number
  status: "active" | "inactive" | "suspended"
  createdAt: string
}

export interface Delivery {
  id: string
  orderId: string
  vendorId: string
  vendorName: string
  vendorAddress: string
  vendorPhone: string
  customerId: string
  customerName: string
  customerAddress: string
  customerPhone: string
  items: { productName: string; quantity: number }[]
  total: number
  deliveryFee: number
  tip?: number
  status: "pending" | "accepted" | "picked_up" | "in_transit" | "delivered" | "cancelled"
  deliveryType: "standard" | "fast" | "emergency"
  riderId?: string
  assignedAt?: string
  pickedUpAt?: string
  deliveredAt?: string
  estimatedDelivery: string
  distance: number
  notes?: string
  customerRating?: number
  deliveryProof?: string
}

interface RiderContextType {
  riders: Rider[]
  deliveries: Delivery[]
  addRider: (rider: Omit<Rider, "id" | "createdAt">) => Promise<Rider>
  updateRider: (id: string, data: Partial<Rider>) => Promise<boolean>
  deleteRider: (id: string) => Promise<boolean>
  toggleRiderOnline: (id: string) => Promise<boolean>
  updateRiderLocation: (id: string, location: { lat: number; lng: number }) => Promise<boolean>
  acceptDelivery: (deliveryId: string, riderId: string) => Promise<boolean>
  rejectDelivery: (deliveryId: string, riderId: string) => Promise<boolean>
  updateDeliveryStatus: (deliveryId: string, status: Delivery["status"]) => Promise<boolean>
  completeDelivery: (deliveryId: string, proof?: string) => Promise<boolean>
  getRiderDeliveries: (riderId: string) => Delivery[]
  getAvailableDeliveries: () => Delivery[]
}

const RiderContext = createContext<RiderContextType | undefined>(undefined)

const initialRiders: Rider[] = [
  {
    id: "rider-1",
    name: "Mike Johnson",
    email: "rider@medcare.com",
    phone: "+1 234 567 8902",
    vehicleType: "Motorcycle",
    vehicleNumber: "NYC-1234",
    isOnline: true,
    isAvailable: true,
    currentLocation: { lat: 40.7128, lng: -74.006 },
    rating: 4.9,
    totalDeliveries: 458,
    earnings: 12500,
    status: "active",
    createdAt: "2024-04-15",
  },
  {
    id: "rider-2",
    name: "Sarah Davis",
    email: "sarah@medcare.com",
    phone: "+1 234 567 8906",
    vehicleType: "Scooter",
    vehicleNumber: "NYC-5678",
    isOnline: true,
    isAvailable: false,
    currentLocation: { lat: 40.7282, lng: -73.9942 },
    rating: 4.7,
    totalDeliveries: 312,
    earnings: 8900,
    status: "active",
    createdAt: "2024-05-01",
  },
  {
    id: "rider-3",
    name: "James Brown",
    email: "james@medcare.com",
    phone: "+1 234 567 8907",
    vehicleType: "Bicycle",
    vehicleNumber: "BK-9012",
    isOnline: false,
    isAvailable: false,
    currentLocation: { lat: 40.7589, lng: -73.9851 },
    rating: 4.5,
    totalDeliveries: 189,
    earnings: 5200,
    status: "active",
    createdAt: "2024-06-01",
  },
]

const initialDeliveries: Delivery[] = [
  {
    id: "del-1",
    orderId: "ORD-1001",
    vendorId: "vendor-1",
    vendorName: "MedPlus Pharmacy",
    vendorAddress: "456 Health Street, New York, NY 10002",
    vendorPhone: "+1 234 567 8901",
    customerId: "user-1",
    customerName: "John Doe",
    customerAddress: "123 Main Street, New York, NY 10001",
    customerPhone: "+1 234 567 8900",
    items: [
      { productName: "Paracetamol 500mg", quantity: 2 },
      { productName: "Vitamin D3 1000IU", quantity: 1 },
    ],
    total: 22.97,
    deliveryFee: 0,
    status: "pending",
    deliveryType: "standard",
    estimatedDelivery: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    distance: 1.2,
  },
  {
    id: "del-2",
    orderId: "ORD-1002",
    vendorId: "vendor-1",
    vendorName: "MedPlus Pharmacy",
    vendorAddress: "456 Health Street, New York, NY 10002",
    vendorPhone: "+1 234 567 8901",
    customerId: "user-2",
    customerName: "Jane Smith",
    customerAddress: "456 Oak Avenue, New York, NY 10002",
    customerPhone: "+1 234 567 8904",
    items: [{ productName: "Ibuprofen 400mg", quantity: 1 }],
    total: 6.99,
    deliveryFee: 0,
    status: "accepted",
    deliveryType: "fast",
    riderId: "rider-1",
    assignedAt: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    estimatedDelivery: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
    distance: 0.8,
  },
  {
    id: "del-3",
    orderId: "ORD-1003",
    vendorId: "vendor-2",
    vendorName: "HealthFirst Store",
    vendorAddress: "789 Wellness Ave, New York, NY 10003",
    vendorPhone: "+1 234 567 8903",
    customerId: "user-3",
    customerName: "Robert Wilson",
    customerAddress: "789 Pine Road, New York, NY 10003",
    customerPhone: "+1 234 567 8905",
    items: [{ productName: "First Aid Kit Essential", quantity: 1 }],
    total: 24.99,
    deliveryFee: 4.99,
    status: "in_transit",
    deliveryType: "emergency",
    riderId: "rider-2",
    assignedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    pickedUpAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    estimatedDelivery: new Date(Date.now() + 5 * 60 * 1000).toISOString(),
    distance: 0.5,
    notes: "EMERGENCY - Deliver ASAP",
  },
]

export function RiderProvider({ children }: { children: React.ReactNode }) {
  const [riders, setRiders] = useState<Rider[]>(initialRiders)
  const [deliveries, setDeliveries] = useState<Delivery[]>(initialDeliveries)

  const addRider = useCallback(async (riderData: Omit<Rider, "id" | "createdAt">) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    const newRider: Rider = {
      ...riderData,
      id: `rider-${Date.now()}`,
      createdAt: new Date().toISOString(),
    }
    setRiders((prev) => [...prev, newRider])
    return newRider
  }, [])

  const updateRider = useCallback(async (id: string, data: Partial<Rider>) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setRiders((prev) => prev.map((r) => (r.id === id ? { ...r, ...data } : r)))
    return true
  }, [])

  const deleteRider = useCallback(async (id: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setRiders((prev) => prev.filter((r) => r.id !== id))
    return true
  }, [])

  const toggleRiderOnline = useCallback(async (id: string) => {
    await new Promise((resolve) => setTimeout(resolve, 300))
    setRiders((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, isOnline: !r.isOnline, isAvailable: !r.isOnline ? r.isAvailable : false } : r,
      ),
    )
    return true
  }, [])

  const updateRiderLocation = useCallback(async (id: string, location: { lat: number; lng: number }) => {
    setRiders((prev) => prev.map((r) => (r.id === id ? { ...r, currentLocation: location } : r)))
    return true
  }, [])

  const acceptDelivery = useCallback(async (deliveryId: string, riderId: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setDeliveries((prev) =>
      prev.map((d) =>
        d.id === deliveryId ? { ...d, riderId, status: "accepted" as const, assignedAt: new Date().toISOString() } : d,
      ),
    )
    setRiders((prev) => prev.map((r) => (r.id === riderId ? { ...r, isAvailable: false } : r)))
    return true
  }, [])

  const rejectDelivery = useCallback(async (deliveryId: string, riderId: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    return true
  }, [])

  const updateDeliveryStatus = useCallback(async (deliveryId: string, status: Delivery["status"]) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setDeliveries((prev) =>
      prev.map((d) => {
        if (d.id !== deliveryId) return d
        const updates: Partial<Delivery> = { status }
        if (status === "picked_up") updates.pickedUpAt = new Date().toISOString()
        if (status === "delivered") updates.deliveredAt = new Date().toISOString()
        return { ...d, ...updates }
      }),
    )
    return true
  }, [])

  const completeDelivery = useCallback(
    async (deliveryId: string, proof?: string) => {
      await new Promise((resolve) => setTimeout(resolve, 500))
      setDeliveries((prev) =>
        prev.map((d) =>
          d.id === deliveryId
            ? { ...d, status: "delivered" as const, deliveredAt: new Date().toISOString(), deliveryProof: proof }
            : d,
        ),
      )
      const delivery = deliveries.find((d) => d.id === deliveryId)
      if (delivery?.riderId) {
        setRiders((prev) =>
          prev.map((r) =>
            r.id === delivery.riderId ? { ...r, isAvailable: true, totalDeliveries: r.totalDeliveries + 1 } : r,
          ),
        )
      }
      return true
    },
    [deliveries],
  )

  const getRiderDeliveries = useCallback(
    (riderId: string) => {
      return deliveries.filter((d) => d.riderId === riderId)
    },
    [deliveries],
  )

  const getAvailableDeliveries = useCallback(() => {
    return deliveries.filter((d) => d.status === "pending" && !d.riderId)
  }, [deliveries])

  return (
    <RiderContext.Provider
      value={{
        riders,
        deliveries,
        addRider,
        updateRider,
        deleteRider,
        toggleRiderOnline,
        updateRiderLocation,
        acceptDelivery,
        rejectDelivery,
        updateDeliveryStatus,
        completeDelivery,
        getRiderDeliveries,
        getAvailableDeliveries,
      }}
    >
      {children}
    </RiderContext.Provider>
  )
}

export function useRider() {
  const context = useContext(RiderContext)
  if (context === undefined) {
    throw new Error("useRider must be used within a RiderProvider")
  }
  return context
}
