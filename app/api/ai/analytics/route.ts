export async function POST(req: Request) {
  const { timeRange } = await req.json()

  // Simulate AI processing delay
  await new Promise((resolve) => setTimeout(resolve, 800))

  // Mock AI-generated analytics data
  const frequentUsers = [
    {
      userId: "USR-001",
      name: "Sarah Johnson",
      purchaseCount: 24,
      totalSpent: 487.52,
      favoriteCategory: "Vitamins",
      lastPurchase: "2 days ago",
      loyaltyTier: "platinum" as const,
    },
    {
      userId: "USR-002",
      name: "Michael Chen",
      purchaseCount: 18,
      totalSpent: 342.18,
      favoriteCategory: "Pain Relief",
      lastPurchase: "5 days ago",
      loyaltyTier: "gold" as const,
    },
    {
      userId: "USR-003",
      name: "Emily Davis",
      purchaseCount: 15,
      totalSpent: 298.65,
      favoriteCategory: "Digestive Health",
      lastPurchase: "1 week ago",
      loyaltyTier: "gold" as const,
    },
    {
      userId: "USR-004",
      name: "Robert Wilson",
      purchaseCount: 12,
      totalSpent: 256.32,
      favoriteCategory: "Diabetes Care",
      lastPurchase: "3 days ago",
      loyaltyTier: "silver" as const,
    },
    {
      userId: "USR-005",
      name: "Amanda Martinez",
      purchaseCount: 10,
      totalSpent: 189.45,
      favoriteCategory: "Allergy",
      lastPurchase: "1 day ago",
      loyaltyTier: "silver" as const,
    },
  ]

  const demandingProducts = [
    {
      productId: "2",
      name: "Vitamin D3 1000IU",
      demandScore: 95,
      trend: "rising" as const,
      predictedSales: 450,
      stockRecommendation: "Increase stock by 40% - high seasonal demand expected",
    },
    {
      productId: "1",
      name: "Paracetamol 500mg",
      demandScore: 92,
      trend: "stable" as const,
      predictedSales: 380,
      stockRecommendation: "Maintain current stock levels - consistent demand",
    },
    {
      productId: "4",
      name: "Cetirizine 10mg",
      demandScore: 88,
      trend: "rising" as const,
      predictedSales: 320,
      stockRecommendation: "Stock up 30% - allergy season approaching",
    },
    {
      productId: "7",
      name: "Multivitamin Complete",
      demandScore: 85,
      trend: "rising" as const,
      predictedSales: 275,
      stockRecommendation: "Increase stock by 25% - growing health awareness trend",
    },
    {
      productId: "3",
      name: "Omeprazole 20mg",
      demandScore: 78,
      trend: "stable" as const,
      predictedSales: 180,
      stockRecommendation: "Current stock adequate - monitor for changes",
    },
    {
      productId: "8",
      name: "Cough Syrup DM",
      demandScore: 72,
      trend: "declining" as const,
      predictedSales: 120,
      stockRecommendation: "Reduce reorder quantity - seasonal decline expected",
    },
  ]

  const insights = {
    summary: `Analysis for ${timeRange || "Last 30 days"}: Your store shows strong performance with a 15% increase in repeat customers. Vitamin and immunity products are trending upward, likely due to seasonal health awareness. Pain relief remains your most stable category with consistent demand.`,
    actionItems: [
      "Launch a loyalty reward for platinum tier customers to increase retention",
      "Bundle Vitamin D3 with Multivitamins for a seasonal promotion",
      "Consider expanding diabetes care product range based on customer interest",
      "Implement automated restock alerts for high-demand items",
      "Create personalized email campaigns for customers who haven't purchased in 2+ weeks",
    ],
    marketTrends: [
      "Immunity supplements demand up 35% compared to last quarter",
      "Online pharmacy orders increased 22% industry-wide",
      "Customers prefer subscription models for recurring medications",
      "Mobile app orders growing faster than web orders",
      "Same-day delivery expectation increasing among customers",
    ],
  }

  return Response.json({
    frequentUsers,
    demandingProducts,
    insights,
  })
}
