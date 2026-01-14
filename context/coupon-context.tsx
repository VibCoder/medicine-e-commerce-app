"use client"

import type React from "react"
import { createContext, useContext, useState, useCallback } from "react"

export type DiscountType = "percentage" | "fixed" | "free_delivery"

export interface Coupon {
  id: string
  code: string
  name: string
  description: string
  discountType: DiscountType
  discountValue: number
  minOrderAmount: number
  maxDiscount?: number
  usageLimit: number
  usedCount: number
  perUserLimit: number
  validFrom: string
  validUntil: string
  isActive: boolean
  applicableCategories?: string[]
  applicableProducts?: string[]
  excludedProducts?: string[]
  createdAt: string
}

export interface CouponUsage {
  id: string
  couponId: string
  userId: string
  orderId: string
  discountApplied: number
  usedAt: string
}

interface CouponContextType {
  coupons: Coupon[]
  couponUsages: CouponUsage[]
  addCoupon: (coupon: Omit<Coupon, "id" | "createdAt" | "usedCount">) => Promise<Coupon>
  updateCoupon: (id: string, data: Partial<Coupon>) => Promise<boolean>
  deleteCoupon: (id: string) => Promise<boolean>
  validateCoupon: (
    code: string,
    userId: string,
    orderAmount: number,
  ) => { valid: boolean; coupon?: Coupon; error?: string }
  applyCoupon: (couponId: string, userId: string, orderId: string, discountApplied: number) => Promise<boolean>
  calculateDiscount: (coupon: Coupon, orderAmount: number) => number
  getActiveCoupons: () => Coupon[]
  getUserCouponUsage: (userId: string, couponId: string) => number
}

const CouponContext = createContext<CouponContextType | undefined>(undefined)

const initialCoupons: Coupon[] = [
  {
    id: "coupon-1",
    code: "WELCOME20",
    name: "Welcome Discount",
    description: "20% off on your first order",
    discountType: "percentage",
    discountValue: 20,
    minOrderAmount: 25,
    maxDiscount: 50,
    usageLimit: 1000,
    usedCount: 234,
    perUserLimit: 1,
    validFrom: "2024-01-01",
    validUntil: "2025-12-31",
    isActive: true,
    createdAt: "2024-01-01",
  },
  {
    id: "coupon-2",
    code: "FLAT10",
    name: "Flat $10 Off",
    description: "Get $10 off on orders above $50",
    discountType: "fixed",
    discountValue: 10,
    minOrderAmount: 50,
    usageLimit: 500,
    usedCount: 89,
    perUserLimit: 3,
    validFrom: "2024-06-01",
    validUntil: "2025-06-30",
    isActive: true,
    createdAt: "2024-06-01",
  },
  {
    id: "coupon-3",
    code: "FREEDELIVERY",
    name: "Free Delivery",
    description: "Free delivery on any order",
    discountType: "free_delivery",
    discountValue: 5.99,
    minOrderAmount: 0,
    usageLimit: 2000,
    usedCount: 456,
    perUserLimit: 5,
    validFrom: "2024-01-01",
    validUntil: "2025-12-31",
    isActive: true,
    createdAt: "2024-01-01",
  },
  {
    id: "coupon-4",
    code: "EMERGENCY50",
    name: "Emergency Order Discount",
    description: "50% off delivery fee for emergency orders",
    discountType: "percentage",
    discountValue: 50,
    minOrderAmount: 0,
    maxDiscount: 25,
    usageLimit: 100,
    usedCount: 12,
    perUserLimit: 2,
    validFrom: "2024-01-01",
    validUntil: "2025-12-31",
    isActive: true,
    createdAt: "2024-01-01",
  },
]

export function CouponProvider({ children }: { children: React.ReactNode }) {
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons)
  const [couponUsages, setCouponUsages] = useState<CouponUsage[]>([])

  const addCoupon = useCallback(async (couponData: Omit<Coupon, "id" | "createdAt" | "usedCount">) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    const newCoupon: Coupon = {
      ...couponData,
      id: `coupon-${Date.now()}`,
      usedCount: 0,
      createdAt: new Date().toISOString(),
    }
    setCoupons((prev) => [...prev, newCoupon])
    return newCoupon
  }, [])

  const updateCoupon = useCallback(async (id: string, data: Partial<Coupon>) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setCoupons((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)))
    return true
  }, [])

  const deleteCoupon = useCallback(async (id: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setCoupons((prev) => prev.filter((c) => c.id !== id))
    return true
  }, [])

  const getUserCouponUsage = useCallback(
    (userId: string, couponId: string) => {
      return couponUsages.filter((u) => u.userId === userId && u.couponId === couponId).length
    },
    [couponUsages],
  )

  const validateCoupon = useCallback(
    (code: string, userId: string, orderAmount: number) => {
      const coupon = coupons.find((c) => c.code.toUpperCase() === code.toUpperCase())

      if (!coupon) {
        return { valid: false, error: "Invalid coupon code" }
      }

      if (!coupon.isActive) {
        return { valid: false, error: "This coupon is no longer active" }
      }

      const now = new Date()
      if (new Date(coupon.validFrom) > now) {
        return { valid: false, error: "This coupon is not yet valid" }
      }

      if (new Date(coupon.validUntil) < now) {
        return { valid: false, error: "This coupon has expired" }
      }

      if (coupon.usedCount >= coupon.usageLimit) {
        return { valid: false, error: "This coupon has reached its usage limit" }
      }

      const userUsage = getUserCouponUsage(userId, coupon.id)
      if (userUsage >= coupon.perUserLimit) {
        return { valid: false, error: "You have already used this coupon the maximum number of times" }
      }

      if (orderAmount < coupon.minOrderAmount) {
        return { valid: false, error: `Minimum order amount is $${coupon.minOrderAmount}` }
      }

      return { valid: true, coupon }
    },
    [coupons, getUserCouponUsage],
  )

  const calculateDiscount = useCallback((coupon: Coupon, orderAmount: number) => {
    let discount = 0

    switch (coupon.discountType) {
      case "percentage":
        discount = (orderAmount * coupon.discountValue) / 100
        if (coupon.maxDiscount) {
          discount = Math.min(discount, coupon.maxDiscount)
        }
        break
      case "fixed":
        discount = coupon.discountValue
        break
      case "free_delivery":
        discount = coupon.discountValue
        break
    }

    return Math.round(discount * 100) / 100
  }, [])

  const applyCoupon = useCallback(
    async (couponId: string, userId: string, orderId: string, discountApplied: number) => {
      await new Promise((resolve) => setTimeout(resolve, 300))

      const usage: CouponUsage = {
        id: `usage-${Date.now()}`,
        couponId,
        userId,
        orderId,
        discountApplied,
        usedAt: new Date().toISOString(),
      }

      setCouponUsages((prev) => [...prev, usage])
      setCoupons((prev) => prev.map((c) => (c.id === couponId ? { ...c, usedCount: c.usedCount + 1 } : c)))

      return true
    },
    [],
  )

  const getActiveCoupons = useCallback(() => {
    const now = new Date()
    return coupons.filter(
      (c) => c.isActive && new Date(c.validFrom) <= now && new Date(c.validUntil) >= now && c.usedCount < c.usageLimit,
    )
  }, [coupons])

  return (
    <CouponContext.Provider
      value={{
        coupons,
        couponUsages,
        addCoupon,
        updateCoupon,
        deleteCoupon,
        validateCoupon,
        applyCoupon,
        calculateDiscount,
        getActiveCoupons,
        getUserCouponUsage,
      }}
    >
      {children}
    </CouponContext.Provider>
  )
}

export function useCoupons() {
  const context = useContext(CouponContext)
  if (context === undefined) {
    throw new Error("useCoupons must be used within a CouponProvider")
  }
  return context
}
