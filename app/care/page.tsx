"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function CarePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-4xl mx-auto px-6 lg:px-8 py-20">
        <h1 className="font-serif text-3xl md:text-4xl text-foreground">Hướng Dẫn Chăm Sóc Hoa</h1>

        <section className="mt-12 space-y-6 text-foreground">
          <p>• Thay nước mỗi 24 giờ</p>
          <p>• Cắt gốc theo góc 45°</p>
          <p>• Tránh ánh nắng trực tiếp</p>
          <p>• Sử dụng gói dưỡng hoa của Lunéa để giữ màu tươi lâu nhất</p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
