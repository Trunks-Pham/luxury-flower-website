"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { useState } from "react"
import Link from "next/link"
import { Heart, SlidersHorizontal, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface Product {
  id: string
  name: string
  nameEn: string
  price: number
  originalPrice?: number
  image: string
  category: string
}

const allProducts: Product[] = [
  {
    id: "1",
    name: "Hồng Trắng Tinh Khôi",
    nameEn: "Pure White Roses",
    price: 2850000,
    image: "/elegant-white-roses-bouquet-minimal-background-lux.jpg",
    category: "roses",
  },
  {
    id: "2",
    name: "Mẫu Đơn Hoàng Gia",
    nameEn: "Royal Peony",
    price: 4500000,
    originalPrice: 5200000,
    image: "/pink-peony-flowers-elegant-bouquet-luxury-photogra.jpg",
    category: "peony",
  },
  {
    id: "3",
    name: "Hướng Dương Provence",
    nameEn: "Provence Sunflower",
    price: 1950000,
    image: "/sunflower-elegant-bouquet-minimal-white-background.jpg",
    category: "sunflower",
  },
  {
    id: "4",
    name: "Ly Casablanca",
    nameEn: "Casablanca Lily",
    price: 3200000,
    image: "/white-casablanca-lily-flowers-luxury-bouquet-photo.jpg",
    category: "lily",
  },
  {
    id: "5",
    name: "Hồng Đỏ Đam Mê",
    nameEn: "Passionate Red Roses",
    price: 3100000,
    image: "/red-roses-elegant-bouquet-luxury-minimal-photograp.jpg",
    category: "roses",
  },
  {
    id: "6",
    name: "Tulip Hà Lan",
    nameEn: "Dutch Tulips",
    price: 2400000,
    image: "/colorful-tulips-elegant-bouquet-luxury-minimal.jpg",
    category: "tulip",
  },
  {
    id: "7",
    name: "Lan Hồ Điệp Trắng",
    nameEn: "White Orchid",
    price: 5800000,
    image: "/white-phalaenopsis-orchid-elegant-luxury-minimal.jpg",
    category: "orchid",
  },
  {
    id: "8",
    name: "Cẩm Tú Cầu Xanh",
    nameEn: "Blue Hydrangea",
    price: 2200000,
    image: "/blue-hydrangea-flowers-elegant-bouquet-minimal.jpg",
    category: "hydrangea",
  },
]

const categories = [
  { id: "all", name: "Tất cả" },
  { id: "roses", name: "Hoa hồng" },
  { id: "peony", name: "Mẫu đơn" },
  { id: "lily", name: "Hoa ly" },
  { id: "orchid", name: "Hoa lan" },
  { id: "tulip", name: "Hoa tulip" },
]

const priceRanges = [
  { id: "all", name: "Tất cả mức giá" },
  { id: "under2m", name: "Dưới 2.000.000₫" },
  { id: "2m-4m", name: "2.000.000₫ - 4.000.000₫" },
  { id: "over4m", name: "Trên 4.000.000₫" },
]

export default function CollectionsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedPrice, setSelectedPrice] = useState("all")
  const [showFilters, setShowFilters] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price) + "₫"
  }

  const filteredProducts = allProducts.filter((product) => {
    if (selectedCategory !== "all" && product.category !== selectedCategory) return false
    if (selectedPrice === "under2m" && product.price >= 2000000) return false
    if (selectedPrice === "2m-4m" && (product.price < 2000000 || product.price > 4000000)) return false
    if (selectedPrice === "over4m" && product.price <= 4000000) return false
    return true
  })

  return (
    <div className="min-h-screen bg-lunea-bg">
      <Header />
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="font-serif text-3xl md:text-4xl text-lunea-text">Bộ sưu tập</h1>
          <p className="mt-3 text-muted-foreground">Khám phá những bó hoa được tuyển chọn kỹ lưỡng</p>
        </div>

        <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-10">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-8">
              {/* Categories */}
              <div>
                <h3 className="text-sm font-medium text-lunea-text mb-4">Loại hoa</h3>
                <div className="space-y-2.5">
                  {categories.map((cat) => (
                    <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                      <div
                        className={cn(
                          "w-4 h-4 border rounded-sm transition-colors flex items-center justify-center",
                          selectedCategory === cat.id
                            ? "border-lunea-gold bg-lunea-gold"
                            : "border-muted-foreground group-hover:border-lunea-text",
                        )}
                      >
                        {selectedCategory === cat.id && (
                          <svg
                            className="w-3 h-3 text-lunea-card"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span
                        className="text-sm text-muted-foreground group-hover:text-lunea-text transition-colors"
                        onClick={() => setSelectedCategory(cat.id)}
                      >
                        {cat.name}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="text-sm font-medium text-lunea-text mb-4">Mức giá</h3>
                <div className="space-y-2.5">
                  {priceRanges.map((range) => (
                    <label key={range.id} className="flex items-center gap-3 cursor-pointer group">
                      <div
                        className={cn(
                          "w-4 h-4 border rounded-sm transition-colors flex items-center justify-center",
                          selectedPrice === range.id
                            ? "border-lunea-gold bg-lunea-gold"
                            : "border-muted-foreground group-hover:border-lunea-text",
                        )}
                      >
                        {selectedPrice === range.id && (
                          <svg
                            className="w-3 h-3 text-lunea-card"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span
                        className="text-sm text-muted-foreground group-hover:text-lunea-text transition-colors"
                        onClick={() => setSelectedPrice(range.id)}
                      >
                        {range.name}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile Filter Button */}
          <div className="lg:hidden mb-6">
            <button
              onClick={() => setShowFilters(true)}
              className="flex items-center gap-2 px-4 py-2.5 border border-border rounded-lg text-sm"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Bộ lọc
            </button>
          </div>

          {/* Mobile Filter Sheet */}
          {showFilters && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-lunea-text/20" onClick={() => setShowFilters(false)} />
              <div className="absolute right-0 top-0 h-full w-80 bg-lunea-card p-6 overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-medium text-lunea-text">Bộ lọc</h2>
                  <button onClick={() => setShowFilters(false)}>
                    <X className="h-5 w-5" />
                  </button>
                </div>
                {/* Same filter content as desktop */}
                <div className="space-y-8">
                  <div>
                    <h3 className="text-sm font-medium text-lunea-text mb-4">Loại hoa</h3>
                    <div className="space-y-2.5">
                      {categories.map((cat) => (
                        <label key={cat.id} className="flex items-center gap-3 cursor-pointer">
                          <div
                            className={cn(
                              "w-4 h-4 border rounded-sm transition-colors flex items-center justify-center",
                              selectedCategory === cat.id
                                ? "border-lunea-gold bg-lunea-gold"
                                : "border-muted-foreground",
                            )}
                          >
                            {selectedCategory === cat.id && (
                              <svg
                                className="w-3 h-3 text-lunea-card"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                          <span className="text-sm" onClick={() => setSelectedCategory(cat.id)}>
                            {cat.name}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-lunea-text mb-4">Mức giá</h3>
                    <div className="space-y-2.5">
                      {priceRanges.map((range) => (
                        <label key={range.id} className="flex items-center gap-3 cursor-pointer">
                          <div
                            className={cn(
                              "w-4 h-4 border rounded-sm transition-colors flex items-center justify-center",
                              selectedPrice === range.id
                                ? "border-lunea-gold bg-lunea-gold"
                                : "border-muted-foreground",
                            )}
                          >
                            {selectedPrice === range.id && (
                              <svg
                                className="w-3 h-3 text-lunea-card"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                          <span className="text-sm" onClick={() => setSelectedPrice(range.id)}>
                            {range.name}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Products Grid */}
          <div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} formatPrice={formatPrice} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-muted-foreground">Không tìm thấy sản phẩm phù hợp</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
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
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <button
          onClick={(e) => {
            e.preventDefault()
            setIsFavorite(!isFavorite)
          }}
          className="absolute top-3 right-3 p-2 bg-lunea-card/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart className={cn("h-4 w-4", isFavorite ? "fill-lunea-gold text-lunea-gold" : "text-lunea-text")} />
        </button>
      </div>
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
