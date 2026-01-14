import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter section */}
      <div className="border-b border-muted-foreground/20">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div>
              <h3 className="text-lg font-semibold">Subscribe to our newsletter</h3>
              <p className="text-sm text-muted">Get updates on new products and exclusive offers</p>
            </div>
            <form className="flex w-full max-w-md gap-2">
              <Input type="email" placeholder="Enter your email" className="bg-background text-foreground" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer content */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company info */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <span className="text-xl font-bold">M</span>
              </div>
              <div>
                <h2 className="text-lg font-bold">MedCare</h2>
                <p className="text-xs text-muted">Your Trusted Pharmacy</p>
              </div>
            </div>
            <p className="mb-4 text-sm text-muted">
              Your one-stop destination for quality medicines and healthcare products. Licensed and certified online
              pharmacy serving customers since 2020.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-muted hover:text-primary">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-muted hover:text-primary">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-muted hover:text-primary">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-muted hover:text-primary">
                <Youtube className="h-5 w-5" />
                <span className="sr-only">Youtube</span>
              </Link>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products" className="text-muted hover:text-primary">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products?category=vitamins-supplements" className="text-muted hover:text-primary">
                  Vitamins & Supplements
                </Link>
              </li>
              <li>
                <Link href="/products?category=pain-relief" className="text-muted hover:text-primary">
                  Pain Relief
                </Link>
              </li>
              <li>
                <Link href="/products?category=diabetes-care" className="text-muted hover:text-primary">
                  Diabetes Care
                </Link>
              </li>
              <li>
                <Link href="/upload-prescription" className="text-muted hover:text-primary">
                  Upload Prescription
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer service */}
          <div>
            <h3 className="mb-4 font-semibold">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/help" className="text-muted hover:text-primary">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="text-muted hover:text-primary">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-muted hover:text-primary">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-muted hover:text-primary">
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-muted hover:text-primary">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="mb-4 font-semibold">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-primary" />
                <span className="text-muted">123 Healthcare Avenue, Medical District, NY 10001, USA</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-primary" />
                <Link href="tel:+18001234567" className="text-muted hover:text-primary">
                  +1 (800) 123-4567
                </Link>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-primary" />
                <Link href="mailto:support@medcare.com" className="text-muted hover:text-primary">
                  support@medcare.com
                </Link>
              </li>
            </ul>
            <div className="mt-4">
              <p className="text-xs text-muted">24/7 Customer Support Available</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-muted-foreground/20">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex flex-col items-center justify-between gap-4 text-sm md:flex-row">
            <p className="text-muted">© {new Date().getFullYear()} MedCare Pharmacy. All rights reserved.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/privacy" className="text-muted hover:text-primary">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-muted hover:text-primary">
                Terms of Service
              </Link>
              <Link href="/licenses" className="text-muted hover:text-primary">
                Licenses
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
