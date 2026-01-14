"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Sparkles, RefreshCw, ShoppingCart, Heart } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { useCart } from "@/context/cart-context"
import { useWishlist } from "@/context/wishlist-context"
import { useToast } from "@/hooks/use-toast"
import { products, type Product } from "@/lib/data/products"
import { cn } from "@/lib/utils"

interface Recommendation {
  productId: string
  reason: string
  score: number
}

export function AIRecommendationsSection() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(true)
  const { addItem } = useCart()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist()
  const { toast } = useToast()

  const fetchRecommendations = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/ai/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          browsingHistory: [],
          purchaseHistory: [],
        }),
      })

      if (!response.ok) throw new Error("Failed to fetch")

      const data = await response.json()
      setRecommendations(data.recommendations || [])
    } catch {
      // Fallback recommendations
      const fallback = products
        .sort(() => Math.random() - 0.5)
        .slice(0, 4)
        .map((p) => ({
          productId: p.id,
          reason: "Popular choice among customers",
          score: Math.floor(Math.random() * 20) + 80,
        }))
      setRecommendations(fallback)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecommendations()
  }, [])

  const getProduct = (id: string): Product | undefined => products.find((p) => p.id === id)

  const handleAddToCart = (product: Product) => {
    if (product.prescriptionRequired) {
      toast({
        title: "Prescription Required",
        description: "Please upload a valid prescription to purchase this item.",
        variant: "destructive",
      })
      return
    }
    addItem(product)
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    })
  }

  const handleWishlistToggle = (product: Product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
      toast({ title: "Removed from wishlist" })
    } else {
      addToWishlist(product)
      toast({ title: "Added to wishlist" })
    }
  }

  return (
    <section className="py-16 bg-gradient-to-b from-primary/5 to-background">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Recommended For You</h2>
              <p className="text-sm text-muted-foreground">AI-powered personalized suggestions</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={fetchRecommendations} disabled={loading}>
            <RefreshCw className={cn("h-4 w-4 mr-1", loading && "animate-spin")} />
            Refresh
          </Button>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="aspect-square w-full" />
                <CardContent className="p-4 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                  <Skeleton className="h-6 w-1/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {recommendations.map((rec) => {
              const product = getProduct(rec.productId)
              if (!product) return null

              const isWishlisted = isInWishlist(product.id)
              const discount = product.originalPrice
                ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
                : 0

              return (
                <Card key={rec.productId} className="group relative overflow-hidden">
                  {/* AI Match Badge */}
                  <Badge className="absolute left-2 top-2 z-10 bg-primary/90">
                    <Sparkles className="h-3 w-3 mr-1" />
                    {rec.score}% match
                  </Badge>

                  {/* Wishlist Button */}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleWishlistToggle(product)}
                    className={cn(
                      "absolute right-2 top-2 z-10 h-8 w-8 rounded-full bg-card/80",
                      !isWishlisted && "opacity-0 group-hover:opacity-100",
                    )}
                  >
                    <Heart
                      className={cn(
                        "h-4 w-4",
                        isWishlisted ? "fill-destructive text-destructive" : "text-muted-foreground",
                      )}
                    />
                  </Button>

                  <Link href={`/products/${product.id}`}>
                    <div className="relative aspect-square overflow-hidden bg-muted">
                      <Image
                        src={product.images[0] || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-4">
                      <p className="text-xs text-muted-foreground">{product.manufacturer}</p>
                      <h3 className="font-medium text-sm line-clamp-2 mt-1">{product.name}</h3>
                      <p className="text-xs text-primary/80 line-clamp-1 mt-1">{rec.reason}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
                        {discount > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {discount}% OFF
                          </Badge>
                        )}
                      </div>
                    </CardContent>
                  </Link>
                  <div className="p-4 pt-0">
                    <Button
                      className="w-full"
                      size="sm"
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.inStock}
                    >
                      <ShoppingCart className="h-4 w-4 mr-2" />
                      Add to Cart
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
