"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Sparkles, RefreshCw } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { products, type Product } from "@/lib/data/products"

interface Recommendation {
  productId: string
  reason: string
  score: number
}

interface AIRecommendationsProps {
  currentProductId?: string
  browsingHistory?: string[]
  purchaseHistory?: string[]
}

export function AIRecommendations({
  currentProductId,
  browsingHistory = [],
  purchaseHistory = [],
}: AIRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [insights, setInsights] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchRecommendations = async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/ai/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentProduct: currentProductId,
          browsingHistory,
          purchaseHistory,
        }),
      })

      if (!response.ok) throw new Error("Failed to fetch recommendations")

      const data = await response.json()
      setRecommendations(data.recommendations || [])
      setInsights(data.insights || "")
    } catch (err) {
      setError("Unable to load AI recommendations")
      // Fallback to random recommendations
      const fallbackRecs = products
        .filter((p) => p.id !== currentProductId)
        .sort(() => Math.random() - 0.5)
        .slice(0, 4)
        .map((p) => ({
          productId: p.id,
          reason: "Popular product in this category",
          score: Math.floor(Math.random() * 30) + 70,
        }))
      setRecommendations(fallbackRecs)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecommendations()
  }, [currentProductId])

  const getProduct = (productId: string): Product | undefined => {
    return products.find((p) => p.id === productId)
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary animate-pulse" />
            <CardTitle>AI Recommendations</CardTitle>
          </div>
          <CardDescription>Finding personalized suggestions...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex gap-3">
                <Skeleton className="h-16 w-16 rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <CardTitle>AI Recommendations</CardTitle>
          </div>
          <Button variant="ghost" size="sm" onClick={fetchRecommendations}>
            <RefreshCw className="h-4 w-4 mr-1" />
            Refresh
          </Button>
        </div>
        {insights && <CardDescription>{insights}</CardDescription>}
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2">
          {recommendations.map((rec) => {
            const product = getProduct(rec.productId)
            if (!product) return null

            return (
              <Link
                key={rec.productId}
                href={`/products/${rec.productId}`}
                className="flex gap-3 rounded-lg border p-3 transition-colors hover:bg-muted/50"
              >
                <div className="h-16 w-16 rounded-lg bg-muted" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-medium text-sm line-clamp-1">{product.name}</h4>
                    <Badge variant="secondary" className="shrink-0 text-xs">
                      {rec.score}% match
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 mt-1">{rec.reason}</p>
                  <p className="text-sm font-semibold text-primary mt-1">${product.price.toFixed(2)}</p>
                </div>
              </Link>
            )
          })}
        </div>
        {error && <p className="text-xs text-muted-foreground mt-4 text-center">{error}</p>}
      </CardContent>
    </Card>
  )
}
