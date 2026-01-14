"use client"

import { useState, useMemo, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Filter, SlidersHorizontal, X } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { ProductCard } from "@/components/products/product-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { products, categories } from "@/lib/data/products"

function ProductsContent() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category")
  const searchQuery = searchParams.get("search") || ""

  const [sortBy, setSortBy] = useState("featured")
  const [selectedCategories, setSelectedCategories] = useState<string[]>(categoryParam ? [categoryParam] : [])
  const [priceRange, setPriceRange] = useState({ min: "", max: "" })
  const [showPrescriptionOnly, setShowPrescriptionOnly] = useState(false)
  const [inStockOnly, setInStockOnly] = useState(false)

  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Search filter - improved to search more fields
    if (searchQuery) {
      const query = searchQuery.toLowerCase().trim()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.genericName.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.manufacturer.toLowerCase().includes(query) ||
          p.tags.some((tag) => tag.toLowerCase().includes(query)),
      )
    }

    // Category filter
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category.toLowerCase().replace(/\s+/g, "-")))
    }

    // Price filter
    if (priceRange.min) {
      result = result.filter((p) => p.price >= Number.parseFloat(priceRange.min))
    }
    if (priceRange.max) {
      result = result.filter((p) => p.price <= Number.parseFloat(priceRange.max))
    }

    // Prescription filter
    if (showPrescriptionOnly) {
      result = result.filter((p) => !p.prescriptionRequired)
    }

    // Stock filter
    if (inStockOnly) {
      result = result.filter((p) => p.inStock)
    }

    // Sort
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-high":
        result.sort((a, b) => b.price - a.price)
        break
      case "rating":
        result.sort((a, b) => b.rating - a.rating)
        break
      case "popular":
        result.sort((a, b) => b.reviewCount - a.reviewCount)
        break
      default:
        // Featured - bestsellers first
        result.sort((a, b) => {
          const aFeatured = a.tags.includes("bestseller") ? 1 : 0
          const bFeatured = b.tags.includes("bestseller") ? 1 : 0
          return bFeatured - aFeatured
        })
    }

    return result
  }, [searchQuery, selectedCategories, priceRange, showPrescriptionOnly, inStockOnly, sortBy])

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) => (prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]))
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setPriceRange({ min: "", max: "" })
    setShowPrescriptionOnly(false)
    setInStockOnly(false)
  }

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="mb-3 font-semibold">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category.id} className="flex items-center space-x-2">
              <Checkbox
                id={category.slug}
                checked={selectedCategories.includes(category.slug)}
                onCheckedChange={() => toggleCategory(category.slug)}
              />
              <Label htmlFor={category.slug} className="text-sm cursor-pointer">
                {category.name} ({category.productCount})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="mb-3 font-semibold">Price Range</h3>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            placeholder="Min"
            value={priceRange.min}
            onChange={(e) => setPriceRange((prev) => ({ ...prev, min: e.target.value }))}
            className="w-24"
          />
          <span className="text-muted-foreground">-</span>
          <Input
            type="number"
            placeholder="Max"
            value={priceRange.max}
            onChange={(e) => setPriceRange((prev) => ({ ...prev, max: e.target.value }))}
            className="w-24"
          />
        </div>
      </div>

      {/* Other filters */}
      <div>
        <h3 className="mb-3 font-semibold">Availability</h3>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Checkbox id="in-stock" checked={inStockOnly} onCheckedChange={(checked) => setInStockOnly(!!checked)} />
            <Label htmlFor="in-stock" className="text-sm cursor-pointer">
              In Stock Only
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="no-prescription"
              checked={showPrescriptionOnly}
              onCheckedChange={(checked) => setShowPrescriptionOnly(!!checked)}
            />
            <Label htmlFor="no-prescription" className="text-sm cursor-pointer">
              No Prescription Required
            </Label>
          </div>
        </div>
      </div>

      {/* Clear filters */}
      <Button variant="outline" className="w-full bg-transparent" onClick={clearFilters}>
        Clear All Filters
      </Button>
    </div>
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          {searchQuery
            ? `Search results for "${searchQuery}"`
            : categoryParam
              ? categories.find((c) => c.slug === categoryParam)?.name || "Products"
              : "All Products"}
        </h1>
        <p className="mt-2 text-muted-foreground">{filteredProducts.length} products found</p>
      </div>

      <div className="flex gap-8">
        {/* Sidebar - Desktop */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-24">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Filters
              </h2>
            </div>
            <FilterContent />
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1">
          {/* Toolbar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {/* Mobile filter button */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" className="lg:hidden bg-transparent">
                    <SlidersHorizontal className="mr-2 h-4 w-4" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <SheetHeader>
                    <SheetTitle>Filters</SheetTitle>
                  </SheetHeader>
                  <div className="mt-6">
                    <FilterContent />
                  </div>
                </SheetContent>
              </Sheet>

              {/* Active filters */}
              {selectedCategories.length > 0 && (
                <div className="hidden flex-wrap gap-2 sm:flex">
                  {selectedCategories.map((slug) => {
                    const cat = categories.find((c) => c.slug === slug)
                    return (
                      <Button key={slug} variant="secondary" size="sm" onClick={() => toggleCategory(slug)}>
                        {cat?.name}
                        <X className="ml-1 h-3 w-3" />
                      </Button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Sort */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Products grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 rounded-full bg-muted p-4">
                <Filter className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold">No products found</h3>
              <p className="mt-2 text-muted-foreground">
                {searchQuery
                  ? `No products match "${searchQuery}". Try a different search term.`
                  : "Try adjusting your filters"}
              </p>
              <Button className="mt-4" onClick={clearFilters}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <CartDrawer />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-8">
              <div className="h-8 w-48 bg-muted animate-pulse rounded mb-8" />
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="h-64 bg-muted animate-pulse rounded-lg" />
                ))}
              </div>
            </div>
          }
        >
          <ProductsContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
