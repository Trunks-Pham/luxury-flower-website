"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { useAuth } from "@/contexts/auth-context"
import { ArrowUpRight, ArrowDownLeft, Plus, CreditCard } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

const transactions = [
  { id: 1, type: "credit", amount: 5000000, description: "Nạp tiền qua MoMo", date: "2025-01-15" },
  { id: 2, type: "debit", amount: 2850000, description: "Thanh toán đơn hàng #LN20250115", date: "2025-01-15" },
  { id: 3, type: "credit", amount: 10000000, description: "Nạp tiền qua chuyển khoản", date: "2025-01-10" },
  { id: 4, type: "debit", amount: 4500000, description: "Thanh toán đơn hàng #LN20250108", date: "2025-01-08" },
]

export default function WalletPage() {
  const { user, isLoggedIn } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoggedIn) {
      router.push("/")
    }
  }, [isLoggedIn, router])

  if (!isLoggedIn || !user) {
    return null
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("vi-VN").format(amount) + " ₫"
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  }

  return (
    <div className="min-h-screen bg-lunea-bg">
      <Header />
      <main className="max-w-4xl mx-auto px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="font-serif text-3xl md:text-4xl text-lunea-text">Lunéa Private Wallet</h1>
          <p className="mt-3 text-muted-foreground">Quản lý số dư và lịch sử giao dịch của bạn</p>
        </div>

        {/* Wallet Card */}
        <div className="bg-lunea-text rounded-2xl p-8 mb-10 relative overflow-hidden">
          {/* Subtle pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-4 right-4 w-32 h-32 border border-lunea-gold/30 rounded-full" />
            <div className="absolute bottom-4 left-4 w-24 h-24 border border-lunea-gold/20 rounded-full" />
          </div>

          <div className="relative">
            <div className="flex items-center gap-3 mb-6">
              <CreditCard className="h-5 w-5 text-lunea-gold" />
              <span className="text-sm text-lunea-gold/80 font-medium tracking-wider uppercase">Ví Lunéa</span>
            </div>

            <p className="text-sm text-white/60 mb-2">Số dư khả dụng</p>
            <p className="text-4xl md:text-5xl font-light text-lunea-gold tracking-tight">
              {formatCurrency(user.walletBalance)}
            </p>

            <div className="mt-8 flex gap-4">
              <button className="flex items-center gap-2 px-5 py-2.5 border border-lunea-gold text-lunea-gold text-sm font-medium hover:bg-lunea-gold/10 transition-colors rounded-lg">
                <Plus className="h-4 w-4" />
                Nạp tiền
              </button>
            </div>
          </div>
        </div>

        {/* Transaction History */}
        <div>
          <h2 className="font-serif text-xl text-lunea-text mb-6">Lịch sử giao dịch</h2>

          <div className="bg-lunea-card rounded-2xl overflow-hidden">
            <div className="divide-y divide-border">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-5 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        tx.type === "credit" ? "bg-green-50" : "bg-red-50"
                      }`}
                    >
                      {tx.type === "credit" ? (
                        <ArrowDownLeft className="h-4 w-4 text-green-600" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4 text-red-600" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-lunea-text">{tx.description}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{formatDate(tx.date)}</p>
                    </div>
                  </div>
                  <span
                    className={`text-sm font-medium ${tx.type === "credit" ? "text-green-600" : "text-lunea-text"}`}
                  >
                    {tx.type === "credit" ? "+" : "-"}
                    {formatCurrency(tx.amount)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
