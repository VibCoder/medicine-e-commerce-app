"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"
import type { Product } from "@/lib/data/products"

export interface Vendor {
  id: string
  name: string
  email: string
  phone: string
  shopName: string
  shopAddress: string
  shopLicense: string
  isVerified: boolean
  rating: number
  totalOrders: number
  revenue: number
  status: "active" | "inactive" | "suspended"
  createdAt: string
  coordinates: { lat: number; lng: number }
}

export interface VendorProduct extends Product {
  vendorId: string
  vendorPrice: number
  stockStatus: "in_stock" | "low_stock" | "out_of_stock"
  lastUpdated: string
}

export interface VendorOrder {
  id: string
  orderId: string
  customerId: string
  customerName: string
  customerPhone: string
  customerAddress: string
  items: { productId: string; productName: string; quantity: number; price: number }[]
  total: number
  status: "pending" | "confirmed" | "preparing" | "ready" | "picked_up" | "delivered" | "cancelled"
  deliveryType: "standard" | "fast" | "emergency"
  riderId?: string
  riderName?: string
  createdAt: string
  estimatedDelivery: string
  notes?: string
}

interface VendorContextType {
  vendors: Vendor[]
  vendorProducts: VendorProduct[]
  vendorOrders: VendorOrder[]
  addVendor: (vendor: Omit<Vendor, "id" | "createdAt">) => Promise<Vendor>
  updateVendor: (id: string, data: Partial<Vendor>) => Promise<boolean>
  deleteVendor: (id: string) => Promise<boolean>
  addVendorProduct: (product: Omit<VendorProduct, "lastUpdated">) => Promise<VendorProduct>
  updateVendorProduct: (productId: string, data: Partial<VendorProduct>) => Promise<boolean>
  deleteVendorProduct: (productId: string) => Promise<boolean>
  updateOrderStatus: (orderId: string, status: VendorOrder["status"]) => Promise<boolean>
  getVendorOrders: (vendorId: string) => VendorOrder[]
  getVendorProducts: (vendorId: string) => VendorProduct[]
  assignRiderToOrder: (orderId: string, riderId: string, riderName: string) => Promise<boolean>
}

const VendorContext = createContext<VendorContextType | undefined>(undefined)

// Mock data
const initialVendors: Vendor[] = [
  {
    id: "vendor-1",
    name: "MedPlus Pharmacy",
    email: "vendor@medcare.com",
    phone: "+1 234 567 8901",
    shopName: "MedPlus Pharmacy",
    shopAddress: "456 Health Street, New York, NY 10002",
    shopLicense: "PHM-2024-001234",
    isVerified: true,
    rating: 4.8,
    totalOrders: 1250,
    revenue: 125000,
    status: "active",
    createdAt: "2024-03-01",
    coordinates: { lat: 40.7128, lng: -74.006 },
  },
  {
    id: "vendor-2",
    name: "HealthFirst Store",
    email: "healthfirst@medcare.com",
    phone: "+1 234 567 8903",
    shopName: "HealthFirst Store",
    shopAddress: "789 Wellness Ave, New York, NY 10003",
    shopLicense: "PHM-2024-001235",
    isVerified: true,
    rating: 4.6,
    totalOrders: 890,
    revenue: 89000,
    status: "active",
    createdAt: "2024-04-15",
    coordinates: { lat: 40.7282, lng: -73.9942 },
  },
]

const initialVendorOrders: VendorOrder[] = [
  {
    id: "vord-1",
    orderId: "ORD-1001",
    customerId: "user-1",
    customerName: "John Doe",
    customerPhone: "+1 234 567 8900",
    customerAddress: "123 Main Street, New York, NY 10001",
    items: [
      { productId: "1", productName: "Paracetamol 500mg", quantity: 2, price: 4.99 },
      { productId: "2", productName: "Vitamin D3 1000IU", quantity: 1, price: 12.99 },
    ],
    total: 22.97,
    status: "pending",
    deliveryType: "standard",
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "vord-2",
    orderId: "ORD-1002",
    customerId: "user-2",
    customerName: "Jane Smith",
    customerPhone: "+1 234 567 8904",
    customerAddress: "456 Oak Avenue, New York, NY 10002",
    items: [{ productId: "6", productName: "Ibuprofen 400mg", quantity: 1, price: 6.99 }],
    total: 6.99,
    status: "confirmed",
    deliveryType: "fast",
    riderId: "rider-1",
    riderName: "Mike Johnson",
    createdAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    estimatedDelivery: new Date(Date.now() + 20 * 60 * 1000).toISOString(),
  },
  {
    id: "vord-3",
    orderId: "ORD-1003",
    customerId: "user-3",
    customerName: "Robert Wilson",
    customerPhone: "+1 234 567 8905",
    customerAddress: "789 Pine Road, New York, NY 10003",
    items: [{ productId: "11", productName: "First Aid Kit Essential", quantity: 1, price: 24.99 }],
    total: 24.99,
    status: "preparing",
    deliveryType: "emergency",
    riderId: "rider-2",
    riderName: "Sarah Davis",
    createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    estimatedDelivery: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    notes: "EMERGENCY - Deliver ASAP",
  },
]

export function VendorProvider({ children }: { children: React.ReactNode }) {
  const [vendors, setVendors] = useState<Vendor[]>(initialVendors)
  const [vendorProducts, setVendorProducts] = useState<VendorProduct[]>([])
  const [vendorOrders, setVendorOrders] = useState<VendorOrder[]>(initialVendorOrders)

  const addVendor = useCallback(async (vendorData: Omit<Vendor, "id" | "createdAt">) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    const newVendor: Vendor = {
      ...vendorData,
      id: `vendor-${Date.now()}`,
      createdAt: new Date().toISOString(),
    }
    setVendors((prev) => [...prev, newVendor])
    return newVendor
  }, [])

  const updateVendor = useCallback(async (id: string, data: Partial<Vendor>) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setVendors((prev) => prev.map((v) => (v.id === id ? { ...v, ...data } : v)))
    return true
  }, [])

  const deleteVendor = useCallback(async (id: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setVendors((prev) => prev.filter((v) => v.id !== id))
    return true
  }, [])

  const addVendorProduct = useCallback(async (product: Omit<VendorProduct, "lastUpdated">) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    const newProduct: VendorProduct = {
      ...product,
      lastUpdated: new Date().toISOString(),
    }
    setVendorProducts((prev) => [...prev, newProduct])
    return newProduct
  }, [])

  const updateVendorProduct = useCallback(async (productId: string, data: Partial<VendorProduct>) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setVendorProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...data, lastUpdated: new Date().toISOString() } : p)),
    )
    return true
  }, [])

  const deleteVendorProduct = useCallback(async (productId: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setVendorProducts((prev) => prev.filter((p) => p.id !== productId))
    return true
  }, [])

  const updateOrderStatus = useCallback(async (orderId: string, status: VendorOrder["status"]) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setVendorOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)))
    return true
  }, [])

  const getVendorOrders = useCallback(
    (vendorId: string) => {
      return vendorOrders
    },
    [vendorOrders],
  )

  const getVendorProducts = useCallback(
    (vendorId: string) => {
      return vendorProducts.filter((p) => p.vendorId === vendorId)
    },
    [vendorProducts],
  )

  const assignRiderToOrder = useCallback(async (orderId: string, riderId: string, riderName: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setVendorOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, riderId, riderName } : o)))
    return true
  }, [])

  return (
    <VendorContext.Provider
      value={{
        vendors,
        vendorProducts,
        vendorOrders,
        addVendor,
        updateVendor,
        deleteVendor,
        addVendorProduct,
        updateVendorProduct,
        deleteVendorProduct,
        updateOrderStatus,
        getVendorOrders,
        getVendorProducts,
        assignRiderToOrder,
      }}
    >
      {children}
    </VendorContext.Provider>
  )
}

export function useVendor() {
  const context = useContext(VendorContext)
  if (context === undefined) {
    throw new Error("useVendor must be used within a VendorProvider")
  }
  return context
}
