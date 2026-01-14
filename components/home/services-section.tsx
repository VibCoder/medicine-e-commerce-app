import { Truck, Shield, Clock, Headphones, CreditCard, RefreshCcw } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Free delivery on orders over $50. Express shipping available.",
  },
  {
    icon: Shield,
    title: "Genuine Products",
    description: "100% authentic medicines sourced directly from manufacturers.",
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    description: "Get your medicines delivered within 1-3 business days.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our pharmacists are available round the clock to assist you.",
  },
  {
    icon: CreditCard,
    title: "Secure Payment",
    description: "Multiple secure payment options including cards and wallets.",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    description: "Hassle-free returns within 7 days of delivery.",
  },
]

export function ServicesSection() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold md:text-3xl">Why Choose MedCare?</h2>
          <p className="mt-2 text-muted-foreground">We are committed to providing you the best healthcare experience</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="border-none bg-muted/50">
              <CardContent className="flex items-start gap-4 p-6">
                <div className="rounded-lg bg-primary/10 p-3">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">{service.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{service.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
