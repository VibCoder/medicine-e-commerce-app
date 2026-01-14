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
"[project]/app/api/ai/recommendations/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
async function POST(req) {
    const { currentProduct, browsingHistory, purchaseHistory } = await req.json();
    // Simulate AI processing delay
    await new Promise((resolve)=>setTimeout(resolve, 500));
    // Mock AI-powered recommendations based on context
    const allRecommendations = [
        {
            productId: "1",
            reason: "Best seller for pain relief - complements your health routine",
            score: 95
        },
        {
            productId: "2",
            reason: "Essential vitamin for immune support - highly recommended for daily wellness",
            score: 92
        },
        {
            productId: "7",
            reason: "Complete nutrition supplement - popular among health-conscious customers",
            score: 88
        },
        {
            productId: "4",
            reason: "Seasonal allergy relief - trending this month",
            score: 85
        },
        {
            productId: "6",
            reason: "Anti-inflammatory option - pairs well with pain management",
            score: 82
        },
        {
            productId: "9",
            reason: "Heart health essential - recommended for preventive care",
            score: 80
        },
        {
            productId: "3",
            reason: "Digestive health support - frequently bought together with vitamins",
            score: 78
        },
        {
            productId: "11",
            reason: "Home safety essential - every household should have one",
            score: 75
        }
    ];
    // Filter out current product if viewing one
    let recommendations = allRecommendations.filter((r)=>r.productId !== currentProduct);
    // Personalize based on browsing/purchase history
    if (browsingHistory?.length > 0 || purchaseHistory?.length > 0) {
        // Boost scores for complementary products
        recommendations = recommendations.map((r)=>({
                ...r,
                score: Math.min(100, r.score + Math.floor(Math.random() * 5)),
                reason: r.reason + " - personalized for you"
            }));
    }
    // Return top 4 recommendations
    const topRecommendations = recommendations.sort((a, b)=>b.score - a.score).slice(0, 4);
    const insights = currentProduct ? "Based on your current selection, we've identified complementary products that other customers frequently purchase together. These recommendations are tailored to enhance your health routine." : "Our AI has analyzed trending products and customer preferences to curate these personalized recommendations for you.";
    return Response.json({
        recommendations: topRecommendations,
        insights
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__c71e289b._.js.map