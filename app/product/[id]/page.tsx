"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { useParams } from "next/navigation"
import { useState } from "react"
import { Heart, Minus, Plus, Truck, RefreshCcw, Shield } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

const productData = {
  id: "1",
  name: "Hồng Trắng Tinh Khôi",
  nameEn: "Pure White Roses",
  price: 2850000,
  description:
    "Bó hoa hồng trắng tinh khôi được tuyển chọn từ những đóa hồng Ecuador cao cấp nhất. Mỗi bông hoa được cắt tỉa tỉ mỉ, sắp xếp hài hòa tạo nên vẻ đẹp thanh lịch và sang trọng. Phù hợp cho mọi dịp đặc biệt từ sinh nhật, kỷ niệm đến các sự kiện quan trọng.",
  images: [
    "/elegant-white-roses-bouquet-luxury-photography.jpg",
    "/white-roses-close-up-detail-luxury.jpg",
    "/white-roses-bouquet-elegant-minimal.jpg",
    "/placeholder.svg?height=800&width=600",
  ],
  details: [
    { label: "Số lượng hoa", value: "24 bông hồng Ecuador" },
    { label: "Kích thước", value: "Cao 50cm, rộng 35cm" },
    { label: "Thời gian tươi", value: "7-10 ngày" },
    { label: "Phụ kiện", value: "Giấy gói cao cấp, nơ lụa" },
  ],
}

export default function ProductDetailPage() {
  const params = useParams()
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN").format(price) + "₫"
  }

  return (
    <div className="min-h-screen bg-lunea-bg">
      <Header />
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm">
          <ol className="flex items-center gap-2 text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-lunea-gold transition-colors">
                Trang chủ
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/collections" className="hover:text-lunea-gold transition-colors">
                Bộ sưu tập
              </Link>
            </li>
            <li>/</li>
            <li className="text-lunea-text">{productData.name}</li>
          </ol>
        </nav>

        <div className="lg:grid lg:grid-cols-2 lg:gap-16">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-lunea-card">
              <img
                src={productData.images[selectedImage] || "/placeholder.svg"}
                alt={productData.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {productData.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    "aspect-square rounded-lg overflow-hidden transition-all",
                    selectedImage === index ? "ring-2 ring-lunea-gold" : "opacity-60 hover:opacity-100",
                  )}
                >
                  <img src={image || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="mt-10 lg:mt-0 space-y-8">
            {/* Header */}
            <div>
              <h1 className="font-serif text-3xl md:text-4xl text-lunea-text">{productData.name}</h1>
              <p className="mt-2 text-lg text-muted-foreground italic">{productData.nameEn}</p>
              <p className="mt-4 text-2xl font-medium text-lunea-text">{formatPrice(productData.price)}</p>
            </div>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed">{productData.description}</p>

            {/* Details */}
            <div className="space-y-3 pt-4 border-t border-border">
              {productData.details.map((detail, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{detail.label}</span>
                  <span className="text-lunea-text">{detail.value}</span>
                </div>
              ))}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-6 pt-4">
              <span className="text-sm text-lunea-text">Số lượng</span>
              <div className="flex items-center border border-border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:bg-muted transition-colors"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center text-sm font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-3 hover:bg-muted transition-colors">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4">
              <button className="flex-1 py-4 border border-lunea-gold text-lunea-text text-sm font-medium hover:bg-lunea-gold/10 transition-colors rounded-lg">
                Thêm vào giỏ
              </button>
              <button className="flex-1 py-4 border border-lunea-gold bg-lunea-gold/5 text-lunea-text text-sm font-medium hover:bg-lunea-gold/20 transition-colors rounded-lg">
                Mua ngay
              </button>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="p-4 border border-border rounded-lg hover:border-lunea-gold transition-colors"
              >
                <Heart className={cn("h-5 w-5", isFavorite ? "fill-lunea-gold text-lunea-gold" : "text-lunea-text")} />
              </button>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div className="text-center">
                <Truck className="h-5 w-5 mx-auto mb-2 text-lunea-text" strokeWidth={1.5} />
                <p className="text-xs text-muted-foreground">
                  Giao hàng
                  <br />
                  miễn phí
                </p>
              </div>
              <div className="text-center">
                <RefreshCcw className="h-5 w-5 mx-auto mb-2 text-lunea-text" strokeWidth={1.5} />
                <p className="text-xs text-muted-foreground">
                  Đổi trả
                  <br />
                  trong 24h
                </p>
              </div>
              <div className="text-center">
                <Shield className="h-5 w-5 mx-auto mb-2 text-lunea-text" strokeWidth={1.5} />
                <p className="text-xs text-muted-foreground">
                  Bảo đảm
                  <br />
                  chất lượng
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
