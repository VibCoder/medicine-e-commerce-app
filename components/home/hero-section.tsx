import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Shield, Truck, Clock, Award } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-accent via-background to-background">
      <div className="mx-auto max-w-7xl px-4 py-12 md:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Shield className="h-4 w-4" />
              Licensed & Certified Online Pharmacy
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Your Health, <span className="text-primary">Our Priority</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl text-pretty">
              Shop for genuine medicines, healthcare products, and wellness items from the comfort of your home. Fast
              delivery, expert care, and unbeatable prices.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/products">
                  Shop Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/upload-prescription">Upload Prescription</Link>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <div className="text-sm">
                  <p className="font-medium">Free Shipping</p>
                  <p className="text-muted-foreground">Over $50</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div className="text-sm">
                  <p className="font-medium">Fast Delivery</p>
                  <p className="text-muted-foreground">1-3 Days</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div className="text-sm">
                  <p className="font-medium">100% Genuine</p>
                  <p className="text-muted-foreground">Products</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Award className="h-5 w-5 text-primary" />
                </div>
                <div className="text-sm">
                  <p className="font-medium">Licensed</p>
                  <p className="text-muted-foreground">Pharmacy</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative hidden lg:block">
            <div className="relative aspect-square">
              <Image
                src="/pharmacist-with-medicine-healthcare-professional-f.jpg"
                alt="Healthcare professional"
                fill
                className="object-contain"
                priority
              />
            </div>
            {/* Floating card */}
            <div className="absolute -left-8 bottom-20 rounded-xl bg-card p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/20">
                  <Shield className="h-6 w-6 text-success" />
                </div>
                <div>
                  <p className="font-semibold">50,000+</p>
                  <p className="text-sm text-muted-foreground">Happy Customers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
