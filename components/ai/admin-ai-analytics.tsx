"use client"

import { useState } from "react"
import { Sparkles, TrendingUp, Users, Package, RefreshCw, ArrowUpRight, ArrowDownRight, Minus } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface FrequentUser {
  userId: string
  name: string
  purchaseCount: number
  totalSpent: number
  favoriteCategory: string
  lastPurchase: string
  loyaltyTier: "bronze" | "silver" | "gold" | "platinum"
}

interface DemandingProduct {
  productId: string
  name: string
  demandScore: number
  trend: "rising" | "stable" | "declining"
  predictedSales: number
  stockRecommendation: string
}

interface Insights {
  summary: string
  actionItems: string[]
  marketTrends: string[]
}

const tierColors = {
  bronze: "bg-amber-600/10 text-amber-600",
  silver: "bg-slate-400/10 text-slate-500",
  gold: "bg-yellow-500/10 text-yellow-600",
  platinum: "bg-purple-500/10 text-purple-600",
}

const trendIcons = {
  rising: ArrowUpRight,
  stable: Minus,
  declining: ArrowDownRight,
}

const trendColors = {
  rising: "text-success",
  stable: "text-muted-foreground",
  declining: "text-destructive",
}

export function AdminAIAnalytics() {
  const [frequentUsers, setFrequentUsers] = useState<FrequentUser[]>([])
  const [demandingProducts, setDemandingProducts] = useState<DemandingProduct[]>([])
  const [insights, setInsights] = useState<Insights | null>(null)
  const [loading, setLoading] = useState(false)
  const [hasLoaded, setHasLoaded] = useState(false)

  const fetchAnalytics = async () => {
    setLoading(true)

    try {
      const response = await fetch("/api/ai/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          timeRange: "Last 30 days",
          orders: [], // In real app, would pass actual order data
          products: [], // In real app, would pass actual product data
        }),
      })

      if (!response.ok) throw new Error("Failed to fetch analytics")

      const data = await response.json()
      setFrequentUsers(data.frequentUsers || [])
      setDemandingProducts(data.demandingProducts || [])
      setInsights(data.insights || null)
      setHasLoaded(true)
    } catch (err) {
      // Fallback mock data
      setFrequentUsers([
        {
          userId: "U001",
          name: "Sarah Johnson",
          purchaseCount: 24,
          totalSpent: 456.78,
          favoriteCategory: "Vitamins & Supplements",
          lastPurchase: "2 days ago",
          loyaltyTier: "gold",
        },
        {
          userId: "U002",
          name: "Michael Chen",
          purchaseCount: 18,
          totalSpent: 312.45,
          favoriteCategory: "Pain Relief",
          lastPurchase: "1 week ago",
          loyaltyTier: "silver",
        },
        {
          userId: "U003",
          name: "Emily Davis",
          purchaseCount: 32,
          totalSpent: 678.9,
          favoriteCategory: "Diabetes Care",
          lastPurchase: "Yesterday",
          loyaltyTier: "platinum",
        },
        {
          userId: "U004",
          name: "James Wilson",
          purchaseCount: 12,
          totalSpent: 198.5,
          favoriteCategory: "Cold & Flu",
          lastPurchase: "3 days ago",
          loyaltyTier: "bronze",
        },
      ])
      setDemandingProducts([
        {
          productId: "2",
          name: "Vitamin D3 1000IU",
          demandScore: 92,
          trend: "rising",
          predictedSales: 450,
          stockRecommendation: "Increase stock by 30%",
        },
        {
          productId: "1",
          name: "Paracetamol 500mg",
          demandScore: 88,
          trend: "stable",
          predictedSales: 380,
          stockRecommendation: "Maintain current levels",
        },
        {
          productId: "4",
          name: "Cetirizine 10mg",
          demandScore: 85,
          trend: "rising",
          predictedSales: 320,
          stockRecommendation: "Stock up for allergy season",
        },
        {
          productId: "7",
          name: "Multivitamin Complete",
          demandScore: 78,
          trend: "rising",
          predictedSales: 280,
          stockRecommendation: "Consider bundle deals",
        },
      ])
      setInsights({
        summary:
          "Overall sales trending upward with strong performance in vitamins and supplements category. Seasonal allergy products showing increased demand.",
        actionItems: [
          "Restock Vitamin D3 - predicted 30% increase in demand",
          "Launch loyalty program for platinum tier customers",
          "Prepare allergy season marketing campaign",
          "Review pricing on pain relief products",
        ],
        marketTrends: [
          "Growing interest in preventive health supplements",
          "Increased demand for home healthcare devices",
          "Shift towards online pharmacy purchases",
        ],
      })
      setHasLoaded(true)
    } finally {
      setLoading(false)
    }
  }

  if (!hasLoaded) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <CardTitle>AI-Powered Analytics</CardTitle>
          </div>
          <CardDescription>Get intelligent insights about your customers and products</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center py-8">
          <Sparkles className="h-12 w-12 text-muted-foreground mb-4" />
          <p className="text-muted-foreground mb-4 text-center">
            AI analytics can help you identify top customers, trending products, and business opportunities.
          </p>
          <Button onClick={fetchAnalytics} disabled={loading}>
            {loading ? (
              <>
                <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate AI Insights
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary animate-pulse" />
            <CardTitle>AI-Powered Analytics</CardTitle>
          </div>
          <CardDescription>Analyzing your data...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-20 w-full" />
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
            <CardTitle>AI-Powered Analytics</CardTitle>
          </div>
          <Button variant="outline" size="sm" onClick={fetchAnalytics}>
            <RefreshCw className="h-4 w-4 mr-1" />
            Refresh
          </Button>
        </div>
        {insights && <CardDescription>{insights.summary}</CardDescription>}
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="users" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="users" className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span className="hidden sm:inline">Top Customers</span>
            </TabsTrigger>
            <TabsTrigger value="products" className="flex items-center gap-1">
              <Package className="h-4 w-4" />
              <span className="hidden sm:inline">Trending Products</span>
            </TabsTrigger>
            <TabsTrigger value="insights" className="flex items-center gap-1">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden sm:inline">Action Items</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="users" className="space-y-4">
            {frequentUsers.map((user) => (
              <div key={user.userId} className="flex items-center justify-between rounded-lg border p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
                    {user.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{user.name}</p>
                      <Badge className={tierColors[user.loyaltyTier]}>{user.loyaltyTier}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {user.purchaseCount} orders • Loves {user.favoriteCategory}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">${user.totalSpent.toFixed(2)}</p>
                  <p className="text-xs text-muted-foreground">Last: {user.lastPurchase}</p>
                </div>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="products" className="space-y-4">
            {demandingProducts.map((product) => {
              const TrendIcon = trendIcons[product.trend]
              return (
                <div key={product.productId} className="flex items-center justify-between rounded-lg border p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                      <Package className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{product.name}</p>
                        <TrendIcon className={`h-4 w-4 ${trendColors[product.trend]}`} />
                      </div>
                      <p className="text-sm text-muted-foreground">{product.stockRecommendation}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="mb-1">
                      {product.demandScore}% demand
                    </Badge>
                    <p className="text-xs text-muted-foreground">Est. {product.predictedSales} units/mo</p>
                  </div>
                </div>
              )
            })}
          </TabsContent>

          <TabsContent value="insights" className="space-y-4">
            <div className="space-y-3">
              <h4 className="font-medium">Action Items</h4>
              <ul className="space-y-2">
                {insights?.actionItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs">
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium">Market Trends</h4>
              <ul className="space-y-2">
                {insights?.marketTrends.map((trend, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <TrendingUp className="h-4 w-4 shrink-0 text-primary" />
                    {trend}
                  </li>
                ))}
              </ul>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
