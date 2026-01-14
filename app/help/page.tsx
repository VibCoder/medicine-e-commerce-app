"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  Package,
  Truck,
  CreditCard,
  RefreshCcw,
  FileText,
  Phone,
  Mail,
  MessageCircle,
  ChevronDown,
  ExternalLink,
} from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { cn } from "@/lib/utils"

const helpCategories = [
  {
    icon: Package,
    title: "Orders",
    description: "Track, modify, or cancel orders",
    link: "/help#orders",
  },
  {
    icon: Truck,
    title: "Shipping & Delivery",
    description: "Delivery times, costs, and tracking",
    link: "/help#shipping",
  },
  {
    icon: CreditCard,
    title: "Payments",
    description: "Payment methods and billing",
    link: "/help#payments",
  },
  {
    icon: RefreshCcw,
    title: "Returns & Refunds",
    description: "Return policy and refund process",
    link: "/help#returns",
  },
  {
    icon: FileText,
    title: "Prescriptions",
    description: "How to upload and verify prescriptions",
    link: "/help#prescriptions",
  },
]

const faqs = [
  {
    category: "orders",
    question: "How can I track my order?",
    answer:
      "You can track your order by visiting the 'Track Order' page and entering your order number or tracking ID. You can also find tracking information in your order confirmation email or by logging into your account and viewing your order history.",
  },
  {
    category: "orders",
    question: "Can I modify or cancel my order after placing it?",
    answer:
      "Orders can be modified or cancelled within 1 hour of placing them, provided they haven't been processed yet. To modify or cancel, go to your account, find the order, and click 'Cancel Order'. If the order has already been processed, please contact our support team.",
  },
  {
    category: "shipping",
    question: "What are the delivery charges?",
    answer:
      "We offer free shipping on all orders over $50. For orders below $50, a flat shipping fee of $5.99 is applied. Express delivery options are also available at checkout for an additional fee.",
  },
  {
    category: "shipping",
    question: "How long does delivery take?",
    answer:
      "Standard delivery takes 3-5 business days. Express delivery (where available) takes 1-2 business days. Delivery times may vary during peak seasons or due to unforeseen circumstances.",
  },
  {
    category: "payments",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards (Visa, MasterCard, American Express), debit cards, PayPal, and Apple Pay. All transactions are encrypted and secure.",
  },
  {
    category: "returns",
    question: "What is your return policy?",
    answer:
      "We accept returns within 30 days of delivery for unopened products in their original packaging. Prescription medications cannot be returned due to safety regulations. Refunds are processed within 5-7 business days after we receive the returned item.",
  },
  {
    category: "returns",
    question: "How do I initiate a return?",
    answer:
      "To initiate a return, log into your account, go to your order history, select the order containing the item you want to return, and click 'Request Return'. You'll receive a return shipping label via email.",
  },
  {
    category: "prescriptions",
    question: "How do I upload my prescription?",
    answer:
      "You can upload your prescription by clicking on 'Upload Prescription' in the navigation menu. Simply take a clear photo or scan of your prescription and upload it. Our licensed pharmacist will verify it within 24 hours.",
  },
  {
    category: "prescriptions",
    question: "What are the requirements for a valid prescription?",
    answer:
      "A valid prescription must include: patient's name, doctor's name and license number, date of prescription, medication name and dosage, and the doctor's signature. Prescriptions older than 6 months are not accepted.",
  },
]

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [openFaq, setOpenFaq] = useState<string | null>(null)

  const filteredFaqs = searchQuery
    ? faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : faqs

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <CartDrawer />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-primary py-16 text-primary-foreground">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">How can we help you?</h1>
            <p className="text-primary-foreground/80 mb-8">Search our help center or browse categories below</p>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for help topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-background text-foreground pl-12 py-6 text-lg"
              />
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-12 bg-muted/30">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-2xl font-bold mb-6 text-center">Browse by Category</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {helpCategories.map((category) => (
                <Card key={category.title} className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <category.icon className="mx-auto h-10 w-10 text-primary mb-3" />
                    <h3 className="font-semibold mb-1">{category.title}</h3>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-12">
          <div className="mx-auto max-w-3xl px-4">
            <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
            {filteredFaqs.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <Search className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No results found for &quot;{searchQuery}&quot;</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {filteredFaqs.map((faq, index) => (
                  <Collapsible
                    key={index}
                    open={openFaq === `faq-${index}`}
                    onOpenChange={(open) => setOpenFaq(open ? `faq-${index}` : null)}
                  >
                    <Card>
                      <CollapsibleTrigger className="w-full">
                        <CardContent className="flex items-center justify-between p-4 text-left">
                          <span className="font-medium pr-4">{faq.question}</span>
                          <ChevronDown
                            className={cn(
                              "h-5 w-5 shrink-0 text-muted-foreground transition-transform",
                              openFaq === `faq-${index}` && "rotate-180",
                            )}
                          />
                        </CardContent>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <CardContent className="pt-0 pb-4 px-4 border-t border-border">
                          <p className="text-muted-foreground pt-4">{faq.answer}</p>
                        </CardContent>
                      </CollapsibleContent>
                    </Card>
                  </Collapsible>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Contact options */}
        <section className="py-12 bg-muted/30">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-2xl font-bold mb-2 text-center">Still need help?</h2>
            <p className="text-muted-foreground text-center mb-8">Our support team is here to help you 24/7</p>
            <div className="grid gap-4 sm:grid-cols-3">
              <Card>
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Call Us</h3>
                  <p className="text-sm text-muted-foreground mb-3">Mon-Fri 8am-8pm EST</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    1-800-MED-CARE
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Email Us</h3>
                  <p className="text-sm text-muted-foreground mb-3">Response within 24 hours</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    support@medcare.com
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <MessageCircle className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Live Chat</h3>
                  <p className="text-sm text-muted-foreground mb-3">Available 24/7</p>
                  <Button className="w-full">Start Chat</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Quick links */}
        <section className="py-12">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-2xl font-bold mb-6 text-center">Quick Links</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                href="/track-order"
                className="flex items-center justify-between rounded-lg border border-border p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Truck className="h-5 w-5 text-primary" />
                  <span>Track Your Order</span>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/upload-prescription"
                className="flex items-center justify-between rounded-lg border border-border p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-primary" />
                  <span>Upload Prescription</span>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/account"
                className="flex items-center justify-between rounded-lg border border-border p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Package className="h-5 w-5 text-primary" />
                  <span>Manage Your Account</span>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/orders"
                className="flex items-center justify-between rounded-lg border border-border p-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <RefreshCcw className="h-5 w-5 text-primary" />
                  <span>View Order History</span>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
