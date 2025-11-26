"use client"

import Link from "next/link"
import { Heart } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface Product {
  id: string
  name: string
  nameEn: string
  price: number
  originalPrice?: number
  image: string
  tag?: string
}

const products: Product[] = [
  {
    id: "1",
    name: "Hồng Trắng Tinh Khôi",
    nameEn: "Pure White Roses",
    price: 2850000,
    image: "/elegant-white-roses-bouquet-minimal-background-lux.jpg",
  },
  {
    id: "2",
    name: "Mẫu Đơn Hoàng Gia",
    nameEn: "Royal Peony",
    price: 4500000,
    originalPrice: 5200000,
    image: "/pink-peony-flowers-elegant-bouquet-luxury-photogra.jpg",
    tag: "Bán chạy",
  },
  {
    id: "3",
    name: "Hướng Dương Provence",
    nameEn: "Provence Sunflower",
    price: 1950000,
    image: "/sunflower-elegant-bouquet-minimal-white-background.jpg",
  },
  {
    id: "4",
    name: "Ly Casablanca",
    nameEn: "Casablanca Lily",
    price: 3200000,
    image: "/white-casablanca-lily-flowers-luxury-bouquet-photo.jpg",
  },
]

export function FeaturedProducts() {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price) + "₫"
  }

  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl md:text-4xl text-lunea-text">Hoa nổi bật</h2>
          <p className="mt-4 text-muted-foreground">Được tuyển chọn kỹ lưỡng từ các vườn hoa cao cấp</p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} formatPrice={formatPrice} />
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-14">
          <Link
            href="/collections"
            className="inline-flex items-center px-8 py-3 border border-lunea-text text-sm font-medium text-lunea-text hover:border-lunea-gold hover:text-lunea-gold transition-colors"
          >
            Xem tất cả
          </Link>
        </div>
      </div>
    </section>
  )
}

function ProductCard({ product, formatPrice }: { product: Product; formatPrice: (price: number) => string }) {
  const [isHovered, setIsHovered] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <Link
      href={`/product/${product.id}`}
      className={cn(
        "group bg-lunea-card rounded-2xl overflow-hidden transition-all duration-300",
        isHovered && "shadow-lg -translate-y-1 ring-1 ring-lunea-gold",
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Tag */}
        {product.tag && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-lunea-text text-lunea-card text-xs font-medium">
            {product.tag}
          </span>
        )}

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.preventDefault()
            setIsFavorite(!isFavorite)
          }}
          className="absolute top-3 right-3 p-2 bg-lunea-card/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-colors",
              isFavorite ? "fill-lunea-gold text-lunea-gold" : "text-lunea-text",
            )}
          />
        </button>
      </div>

      {/* Info */}
      <div className="p-4 lg:p-5">
        <h3 className="font-serif text-base lg:text-lg text-lunea-text leading-snug">{product.name}</h3>
        <p className="mt-1 text-xs text-muted-foreground italic">{product.nameEn}</p>
        <div className="mt-3 flex items-center gap-2">
          <span className={cn("text-sm font-medium", product.originalPrice ? "text-lunea-gold" : "text-lunea-text")}>
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </Link>
  )
}
