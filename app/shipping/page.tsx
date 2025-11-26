"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-4xl mx-auto px-6 lg:px-8 py-20">
        <h1 className="font-serif text-3xl md:text-4xl text-foreground">Chính Sách Giao Hàng</h1>

        <section className="mt-12 space-y-6 text-foreground leading-relaxed">
          <p>✔ Giao nhanh trong 2 giờ tại TP.HCM.</p>
          <p>✔ Miễn phí giao trong bán kính 5km.</p>
          <p>✔ Hỗ trợ giao gấp cho các sự kiện doanh nhân, khách VIP.</p>
        </section>
      </main>

      <Footer />
    </div>
  )
}
