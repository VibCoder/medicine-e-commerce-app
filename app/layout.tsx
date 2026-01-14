import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/toaster"
import { CartProvider } from "@/context/cart-context"
import { AuthProvider } from "@/context/auth-context"
import { OrderProvider } from "@/context/order-context"
import { WishlistProvider } from "@/context/wishlist-context"
import { VendorProvider } from "@/context/vendor-context"
import { RiderProvider } from "@/context/rider-context"
import { NotificationProvider } from "@/context/notification-context"
import { CouponProvider } from "@/context/coupon-context"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "MedCare - Your Trusted Online Pharmacy",
  description:
    "Shop for genuine medicines, healthcare products, and wellness items. Licensed online pharmacy with fast delivery and expert care.",
  keywords: ["pharmacy", "medicine", "healthcare", "online pharmacy", "buy medicine online"],
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#0d9488",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <AuthProvider>
          <NotificationProvider>
            <CouponProvider>
              <VendorProvider>
                <RiderProvider>
                  <CartProvider>
                    <OrderProvider>
                      <WishlistProvider>
                        {children}
                        <Toaster />
                      </WishlistProvider>
                    </OrderProvider>
                  </CartProvider>
                </RiderProvider>
              </VendorProvider>
            </CouponProvider>
          </NotificationProvider>
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  )
}
