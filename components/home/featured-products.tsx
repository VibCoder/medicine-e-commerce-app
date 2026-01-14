import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ProductCard } from "@/components/products/product-card"
import { getFeaturedProducts } from "@/lib/data/products"

export function FeaturedProducts() {
  const featuredProducts = getFeaturedProducts()

  return (
    <section className="bg-muted/50 py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Bestsellers</h2>
            <p className="mt-2 text-muted-foreground">Our most popular products loved by customers</p>
          </div>
          <Link
            href="/products?sort=popular"
            className="hidden items-center gap-1 text-sm font-medium text-primary hover:underline md:flex"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <Link
          href="/products?sort=popular"
          className="mt-6 flex items-center justify-center gap-1 text-sm font-medium text-primary hover:underline md:hidden"
        >
          View All Bestsellers <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
