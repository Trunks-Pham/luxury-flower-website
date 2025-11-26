"use client"

import Link from "next/link"
import { Search, Heart, ShoppingBag, User, Wallet } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { useState } from "react"
import { cn } from "@/lib/utils"

export function Header() {
  const { user, isLoggedIn, login, logout } = useAuth()
  const [cartCount] = useState(2)
  const [searchFocused, setSearchFocused] = useState(false)

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN").format(amount) + " ₫"
  }

  return (
    <header className="sticky top-0 z-50 bg-lunea-card border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <h1 className="font-serif text-2xl tracking-wide text-lunea-text">Lunéa</h1>
          </Link>

          {/* Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-10">
            <Link
              href="/collections"
              className="text-sm font-medium text-lunea-text hover:text-lunea-gold transition-colors"
            >
              Bộ sưu tập
            </Link>
            <Link
              href="/occasions"
              className="text-sm font-medium text-lunea-text hover:text-lunea-gold transition-colors"
            >
              Dịp đặc biệt
            </Link>
            <Link
              href="/subscription"
              className="text-sm font-medium text-lunea-text hover:text-lunea-gold transition-colors"
            >
              Đặt định kỳ
            </Link>
            <Link href="/about" className="text-sm font-medium text-lunea-text hover:text-lunea-gold transition-colors">
              Về Lunéa
            </Link>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className={cn("relative w-full transition-all duration-200", searchFocused && "scale-[1.02]")}>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Tìm kiếm hoa, bó hoa..."
                className="w-full h-10 pl-11 pr-4 bg-transparent border border-border rounded-full text-sm placeholder:text-muted-foreground focus:outline-none focus:border-lunea-gold transition-colors"
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-5">
            {/* Search - Mobile */}
            <button className="md:hidden p-2 hover:text-lunea-gold transition-colors">
              <Search className="h-5 w-5" />
            </button>

            {/* Favorites */}
            <Link href="/favorites" className="p-2 hover:text-lunea-gold transition-colors">
              <Heart className="h-5 w-5" />
            </Link>

            {/* Cart */}
            <Link href="/cart" className="relative p-2 hover:text-lunea-gold transition-colors">
              <ShoppingBag className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-5 w-5 flex items-center justify-center bg-lunea-text text-lunea-card text-xs font-medium rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Wallet - Only show when logged in */}
            {isLoggedIn && user && (
              <Link
                href="/wallet"
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 hover:text-lunea-gold transition-colors group"
              >
                <Wallet className="h-4 w-4" />
                <span className="text-sm font-medium group-hover:text-lunea-gold">
                  {formatCurrency(user.walletBalance)}
                </span>
              </Link>
            )}

            {/* User/Login */}
            {isLoggedIn ? (
              <button onClick={logout} className="flex items-center gap-2">
                <div className="h-9 w-9 rounded-full overflow-hidden border border-border hover:border-lunea-gold transition-colors">
                  <img
                    src={user?.avatar || "/placeholder.svg?height=36&width=36&query=user avatar"}
                    alt={user?.name || "User"}
                    className="h-full w-full object-cover"
                  />
                </div>
              </button>
            ) : (
              <button
                onClick={() => login("demo@lunea.vn", "password")}
                className="p-2 hover:text-lunea-gold transition-colors"
              >
                <User className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
