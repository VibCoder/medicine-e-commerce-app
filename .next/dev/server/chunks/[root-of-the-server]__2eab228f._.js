module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/app/api/ai/analytics/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
async function POST(req) {
    const { timeRange } = await req.json();
    // Simulate AI processing delay
    await new Promise((resolve)=>setTimeout(resolve, 800));
    // Mock AI-generated analytics data
    const frequentUsers = [
        {
            userId: "USR-001",
            name: "Sarah Johnson",
            purchaseCount: 24,
            totalSpent: 487.52,
            favoriteCategory: "Vitamins",
            lastPurchase: "2 days ago",
            loyaltyTier: "platinum"
        },
        {
            userId: "USR-002",
            name: "Michael Chen",
            purchaseCount: 18,
            totalSpent: 342.18,
            favoriteCategory: "Pain Relief",
            lastPurchase: "5 days ago",
            loyaltyTier: "gold"
        },
        {
            userId: "USR-003",
            name: "Emily Davis",
            purchaseCount: 15,
            totalSpent: 298.65,
            favoriteCategory: "Digestive Health",
            lastPurchase: "1 week ago",
            loyaltyTier: "gold"
        },
        {
            userId: "USR-004",
            name: "Robert Wilson",
            purchaseCount: 12,
            totalSpent: 256.32,
            favoriteCategory: "Diabetes Care",
            lastPurchase: "3 days ago",
            loyaltyTier: "silver"
        },
        {
            userId: "USR-005",
            name: "Amanda Martinez",
            purchaseCount: 10,
            totalSpent: 189.45,
            favoriteCategory: "Allergy",
            lastPurchase: "1 day ago",
            loyaltyTier: "silver"
        }
    ];
    const demandingProducts = [
        {
            productId: "2",
            name: "Vitamin D3 1000IU",
            demandScore: 95,
            trend: "rising",
            predictedSales: 450,
            stockRecommendation: "Increase stock by 40% - high seasonal demand expected"
        },
        {
            productId: "1",
            name: "Paracetamol 500mg",
            demandScore: 92,
            trend: "stable",
            predictedSales: 380,
            stockRecommendation: "Maintain current stock levels - consistent demand"
        },
        {
            productId: "4",
            name: "Cetirizine 10mg",
            demandScore: 88,
            trend: "rising",
            predictedSales: 320,
            stockRecommendation: "Stock up 30% - allergy season approaching"
        },
        {
            productId: "7",
            name: "Multivitamin Complete",
            demandScore: 85,
            trend: "rising",
            predictedSales: 275,
            stockRecommendation: "Increase stock by 25% - growing health awareness trend"
        },
        {
            productId: "3",
            name: "Omeprazole 20mg",
            demandScore: 78,
            trend: "stable",
            predictedSales: 180,
            stockRecommendation: "Current stock adequate - monitor for changes"
        },
        {
            productId: "8",
            name: "Cough Syrup DM",
            demandScore: 72,
            trend: "declining",
            predictedSales: 120,
            stockRecommendation: "Reduce reorder quantity - seasonal decline expected"
        }
    ];
    const insights = {
        summary: `Analysis for ${timeRange || "Last 30 days"}: Your store shows strong performance with a 15% increase in repeat customers. Vitamin and immunity products are trending upward, likely due to seasonal health awareness. Pain relief remains your most stable category with consistent demand.`,
        actionItems: [
            "Launch a loyalty reward for platinum tier customers to increase retention",
            "Bundle Vitamin D3 with Multivitamins for a seasonal promotion",
            "Consider expanding diabetes care product range based on customer interest",
            "Implement automated restock alerts for high-demand items",
            "Create personalized email campaigns for customers who haven't purchased in 2+ weeks"
        ],
        marketTrends: [
            "Immunity supplements demand up 35% compared to last quarter",
            "Online pharmacy orders increased 22% industry-wide",
            "Customers prefer subscription models for recurring medications",
            "Mobile app orders growing faster than web orders",
            "Same-day delivery expectation increasing among customers"
        ]
    };
    return Response.json({
        frequentUsers,
        demandingProducts,
        insights
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__2eab228f._.js.map