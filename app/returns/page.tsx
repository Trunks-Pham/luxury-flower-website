"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-4xl mx-auto px-6 lg:px-8 py-20">
        <h1 className="font-serif text-3xl md:text-4xl text-foreground">Chính Sách Đổi Trả</h1>

        <section className="mt-12 space-y-6 text-foreground">
          <p>✔ Đổi mới trong 2 giờ nếu hoa bị hư hại.</p>
          <p>✔ Cam kết hoa đúng mẫu, đúng số lượng và chất lượng.</p>
          <p>✔ Hỗ trợ khách VIP 24/7.</p>
        </section>
      </main>

      <Footer />
    </div>
  )
}
