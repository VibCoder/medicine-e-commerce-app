import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { categories } from "@/lib/data/products"

export function CategoriesSection() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Shop by Category</h2>
            <p className="mt-2 text-muted-foreground">Browse our wide range of healthcare products</p>
          </div>
          <Link
            href="/products"
            className="hidden items-center gap-1 text-sm font-medium text-primary hover:underline md:flex"
          >
            View All <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.id} href={`/products?category=${category.slug}`}>
              <Card className="group h-full transition-all hover:border-primary hover:shadow-md">
                <CardContent className="flex flex-col items-center p-6 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-3xl transition-transform group-hover:scale-110">
                    {category.icon}
                  </div>
                  <h3 className="font-medium">{category.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{category.productCount} products</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <Link
          href="/products"
          className="mt-6 flex items-center justify-center gap-1 text-sm font-medium text-primary hover:underline md:hidden"
        >
          View All Categories <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
