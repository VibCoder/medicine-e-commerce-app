"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart, ShoppingCart, Trash2, Share2 } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { CartDrawer } from "@/components/cart/cart-drawer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useCart } from "@/context/cart-context"
import { useWishlist } from "@/context/wishlist-context"
import { useToast } from "@/hooks/use-toast"

export default function WishlistPage() {
  const { items: wishlist, removeItem } = useWishlist()
  const { addItem } = useCart()
  const { toast } = useToast()

  const removeFromWishlist = (productId: string) => {
    removeItem(productId)
    toast({
      title: "Removed from wishlist",
      description: "Item has been removed from your wishlist.",
    })
  }

  const moveToCart = (product: (typeof wishlist)[0]) => {
    addItem(product)
    removeItem(product.id)
    toast({
      title: "Added to cart",
      description: `${product.name} has been moved to your cart.`,
    })
  }

  const shareWishlist = () => {
    navigator.clipboard.writeText(window.location.href)
    toast({
      title: "Link copied!",
      description: "Wishlist link copied to clipboard.",
    })
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <CartDrawer />
      <main className="flex-1 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold">My Wishlist</h1>
              <p className="text-muted-foreground">{wishlist.length} items saved</p>
            </div>
            {wishlist.length > 0 && (
              <Button variant="outline" onClick={shareWishlist}>
                <Share2 className="mr-2 h-4 w-4" />
                Share Wishlist
              </Button>
            )}
          </div>

          {wishlist.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16">
                <Heart className="h-16 w-16 text-muted-foreground mb-4" />
                <h2 className="text-xl font-semibold mb-2">Your wishlist is empty</h2>
                <p className="text-muted-foreground mb-6">Save items you like by clicking the heart icon</p>
                <Button asChild>
                  <Link href="/products">Browse Products</Link>
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {wishlist.map((product) => (
                <Card key={product.id} className="overflow-hidden">
                  <CardContent className="p-0">
                    <Link href={`/products/${product.id}`}>
                      <div className="relative aspect-square bg-muted">
                        <Image
                          src={product.images[0] || "/placeholder.svg"}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </Link>
                    <div className="p-4">
                      <Link href={`/products/${product.id}`}>
                        <h3 className="font-medium line-clamp-1 hover:text-primary">{product.name}</h3>
                      </Link>
                      <p className="text-sm text-muted-foreground">{product.packSize}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                      <div className="mt-4 flex gap-2">
                        <Button className="flex-1" size="sm" onClick={() => moveToCart(product)}>
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          Add to Cart
                        </Button>
                        <Button
                          variant="outline"
                          size="icon"
                          className="shrink-0 bg-transparent"
                          onClick={() => removeFromWishlist(product.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
