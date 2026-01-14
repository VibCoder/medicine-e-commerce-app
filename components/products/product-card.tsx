"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { ShoppingCart, Heart, Star, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { useCart } from "@/context/cart-context"
import { useWishlist } from "@/context/wishlist-context"
import { useToast } from "@/hooks/use-toast"
import type { Product } from "@/lib/data/products"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlist()
  const { toast } = useToast()

  const isWishlisted = isInWishlist(product.id)

  const handleAddToCart = () => {
    if (product.prescriptionRequired) {
      toast({
        title: "Prescription Required",
        description: "Please upload a valid prescription to purchase this item.",
        variant: "destructive",
      })
      return
    }
    addItem(product)
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    })
  }

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (isWishlisted) {
      removeFromWishlist(product.id)
      toast({
        title: "Removed from wishlist",
        description: `${product.name} has been removed from your wishlist.`,
      })
    } else {
      addToWishlist(product)
      toast({
        title: "Added to wishlist",
        description: `${product.name} has been added to your wishlist.`,
      })
    }
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <Card className="group relative overflow-hidden transition-shadow hover:shadow-lg">
      {/* Badges */}
      <div className="absolute left-2 top-2 z-10 flex flex-col gap-1">
        {discount > 0 && (
          <Badge variant="destructive" className="text-xs">
            {discount}% OFF
          </Badge>
        )}
        {product.prescriptionRequired && (
          <Badge variant="secondary" className="text-xs">
            Rx Required
          </Badge>
        )}
        {!product.inStock && (
          <Badge variant="outline" className="bg-card text-xs">
            Out of Stock
          </Badge>
        )}
      </div>

      <Button
        variant="ghost"
        size="icon"
        onClick={handleWishlistToggle}
        className={cn(
          "absolute right-2 top-2 z-10 h-8 w-8 rounded-full bg-card/80 transition-all hover:bg-card",
          isWishlisted ? "opacity-100" : "opacity-0 group-hover:opacity-100",
        )}
      >
        <Heart
          className={cn(
            "h-4 w-4 transition-colors",
            isWishlisted ? "fill-destructive text-destructive" : "text-muted-foreground",
          )}
        />
        <span className="sr-only">{isWishlisted ? "Remove from wishlist" : "Add to wishlist"}</span>
      </Button>

      <Link href={`/products/${product.id}`}>
        <CardContent className="p-4">
          {/* Image */}
          <div className="relative mb-4 aspect-square overflow-hidden rounded-lg bg-muted">
            <Image
              src={product.images[0] || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover transition-transform group-hover:scale-105"
            />
          </div>

          {/* Info */}
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">{product.manufacturer}</p>
            <h3 className="font-medium line-clamp-2 text-sm leading-tight">{product.name}</h3>
            <p className="text-xs text-muted-foreground">{product.packSize}</p>

            {/* Rating */}
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-warning text-warning" />
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-primary">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">${product.originalPrice.toFixed(2)}</span>
              )}
            </div>
          </div>
        </CardContent>
      </Link>

      <CardFooter className="p-4 pt-0">
        <Button className="w-full" onClick={handleAddToCart} disabled={!product.inStock}>
          {product.prescriptionRequired ? (
            <>
              <AlertCircle className="mr-2 h-4 w-4" />
              Upload Prescription
            </>
          ) : (
            <>
              <ShoppingCart className="mr-2 h-4 w-4" />
              Add to Cart
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}
