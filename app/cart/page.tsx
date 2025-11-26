"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { useState } from "react"
import { Minus, Plus, X, Wallet } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import Link from "next/link"
import { cn } from "@/lib/utils"

const initialCartItems = [
  {
    id: "1",
    name: "Hồng Trắng Tinh Khôi",
    nameEn: "Pure White Roses",
    price: 2850000,
    quantity: 1,
    image: "/placeholder.svg?height=200&width=160",
  },
  {
    id: "2",
    name: "Mẫu Đơn Hoàng Gia",
    nameEn: "Royal Peony",
    price: 4500000,
    quantity: 1,
    image: "/placeholder.svg?height=200&width=160",
  },
]

export default function CartPage() {
  const { user, isLoggedIn } = useAuth()
  const [cartItems, setCartItems] = useState(initialCartItems)
  const [useWallet, setUseWallet] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN").format(amount) + "₫"
  }

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item)),
    )
  }

  const removeItem = (id: string) => {
    setCartItems((items) => items.filter((item) => item.id !== id))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 0 // Free shipping
  const walletDeduction = useWallet && user ? Math.min(user.walletBalance, subtotal) : 0
  const total = subtotal + shipping - walletDeduction

  return (
    <div className="min-h-screen bg-lunea-bg">
      <Header />
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <h1 className="font-serif text-3xl md:text-4xl text-lunea-text mb-10">Giỏ hàng</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground mb-6">Giỏ hàng của bạn đang trống</p>
            <Link
              href="/collections"
              className="inline-flex px-6 py-3 border border-lunea-text text-sm font-medium hover:border-lunea-gold hover:text-lunea-gold transition-colors"
            >
              Tiếp tục mua sắm
            </Link>
          </div>
        ) : (
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 bg-lunea-card rounded-2xl">
                  <div className="w-24 h-32 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-serif text-lg text-lunea-text">{item.name}</h3>
                        <p className="text-xs text-muted-foreground italic">{item.nameEn}</p>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1.5 hover:bg-muted rounded-lg transition-colors"
                      >
                        <X className="h-4 w-4 text-muted-foreground" />
                      </button>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center border border-border rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-2 hover:bg-muted transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-2 hover:bg-muted transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="font-medium text-lunea-text">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="mt-8 lg:mt-0">
              <div className="bg-lunea-card rounded-2xl p-6 sticky top-28">
                <h2 className="font-serif text-xl text-lunea-text mb-6">Tổng đơn hàng</h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tạm tính</span>
                    <span className="text-lunea-text">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phí giao hàng</span>
                    <span className="text-lunea-gold">Miễn phí</span>
                  </div>

                  {/* Wallet Payment Option - Only show when logged in */}
                  {isLoggedIn && user && (
                    <div className="pt-3 border-t border-border">
                      <label className="flex items-center justify-between cursor-pointer group">
                        <div className="flex items-center gap-3">
                          <div
                            className={cn(
                              "w-4 h-4 border rounded-sm transition-colors flex items-center justify-center",
                              useWallet ? "border-lunea-gold bg-lunea-gold" : "border-muted-foreground",
                            )}
                          >
                            {useWallet && (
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
                          <div className="flex items-center gap-2">
                            <Wallet className="h-4 w-4 text-lunea-text" />
                            <span className="text-muted-foreground">Sử dụng ví Lunéa</span>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={useWallet}
                          onChange={(e) => setUseWallet(e.target.checked)}
                          className="sr-only"
                        />
                      </label>
                      <p className="mt-2 text-xs text-muted-foreground ml-7">
                        Số dư: {formatCurrency(user.walletBalance)}
                      </p>
                      {useWallet && (
                        <div className="flex justify-between mt-2 text-lunea-gold">
                          <span>Khấu trừ từ ví</span>
                          <span>-{formatCurrency(walletDeduction)}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
                  <span className="font-medium text-lunea-text">Tổng cộng</span>
                  <span className="text-xl font-medium text-lunea-text">{formatCurrency(total)}</span>
                </div>

                <button className="w-full mt-6 py-4 border border-lunea-gold text-lunea-text text-sm font-medium hover:bg-lunea-gold/10 transition-colors rounded-lg">
                  Tiến hành thanh toán
                </button>

                <Link
                  href="/collections"
                  className="block text-center mt-4 text-sm text-muted-foreground hover:text-lunea-gold transition-colors"
                >
                  Tiếp tục mua sắm
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
