"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"

export type UserRole = "customer" | "admin" | "vendor" | "rider"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  phone?: string
  avatar?: string
  address?: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
    coordinates?: { lat: number; lng: number }
  }
  // Vendor specific
  shopName?: string
  shopAddress?: string
  shopLicense?: string
  isVerified?: boolean
  // Rider specific
  vehicleType?: string
  vehicleNumber?: string
  isOnline?: boolean
  currentLocation?: { lat: number; lng: number }
  // Permissions
  permissions?: string[]
  createdAt?: string
  status?: "active" | "inactive" | "suspended"
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, name: string, role?: UserRole) => Promise<boolean>
  logout: () => void
  updateProfile: (data: Partial<User>) => Promise<boolean>
  hasPermission: (permission: string) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const mockUsers: { email: string; password: string; user: User }[] = [
  {
    email: "admin@medcare.com",
    password: "admin123",
    user: {
      id: "admin-1",
      email: "admin@medcare.com",
      name: "Admin User",
      role: "admin",
      permissions: ["all"],
      createdAt: "2024-01-01",
      status: "active",
    },
  },
  {
    email: "customer@example.com",
    password: "customer123",
    user: {
      id: "user-1",
      email: "customer@example.com",
      name: "John Doe",
      role: "customer",
      phone: "+1 234 567 8900",
      address: {
        street: "123 Main Street",
        city: "New York",
        state: "NY",
        zipCode: "10001",
        country: "USA",
        coordinates: { lat: 40.7128, lng: -74.006 },
      },
      createdAt: "2024-06-15",
      status: "active",
    },
  },
  {
    email: "vendor@medcare.com",
    password: "vendor123",
    user: {
      id: "vendor-1",
      email: "vendor@medcare.com",
      name: "MedPlus Pharmacy",
      role: "vendor",
      phone: "+1 234 567 8901",
      shopName: "MedPlus Pharmacy",
      shopAddress: "456 Health Street, New York, NY 10002",
      shopLicense: "PHM-2024-001234",
      isVerified: true,
      permissions: ["manage_products", "manage_orders", "view_reports"],
      createdAt: "2024-03-01",
      status: "active",
    },
  },
  {
    email: "rider@medcare.com",
    password: "rider123",
    user: {
      id: "rider-1",
      email: "rider@medcare.com",
      name: "Mike Johnson",
      role: "rider",
      phone: "+1 234 567 8902",
      vehicleType: "Motorcycle",
      vehicleNumber: "NYC-1234",
      isOnline: true,
      currentLocation: { lat: 40.7128, lng: -74.006 },
      permissions: ["view_deliveries", "update_delivery_status"],
      createdAt: "2024-04-15",
      status: "active",
    },
  },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const found = mockUsers.find((u) => u.email === email && u.password === password)

    if (found) {
      setUser(found.user)
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }, [])

  const register = useCallback(async (email: string, password: string, name: string, role: UserRole = "customer") => {
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      name,
      role,
      createdAt: new Date().toISOString(),
      status: "active",
    }

    setUser(newUser)
    setIsLoading(false)
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const updateProfile = useCallback(
    async (data: Partial<User>) => {
      setIsLoading(true)
      await new Promise((resolve) => setTimeout(resolve, 500))

      if (user) {
        setUser({ ...user, ...data })
      }

      setIsLoading(false)
      return true
    },
    [user],
  )

  const hasPermission = useCallback(
    (permission: string) => {
      if (!user) return false
      if (user.role === "admin") return true
      return user.permissions?.includes(permission) || user.permissions?.includes("all") || false
    },
    [user],
  )

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        updateProfile,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
