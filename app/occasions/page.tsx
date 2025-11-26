"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function OccasionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-4xl mx-auto px-6 lg:px-8 py-20">
        <h1 className="font-serif text-3xl md:text-4xl text-foreground">Hoa Cho Dịp Đặc Biệt</h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          Những thiết kế hoa được tuyển chọn tinh tế dành riêng cho những khoảnh khắc đáng trân quý nhất của bạn.
        </p>

        <section className="mt-12 space-y-6 text-foreground leading-relaxed">
          <p>
            Từ lễ kỷ niệm, sinh nhật, tiệc doanh nhân cho đến những khoảnh khắc riêng tư đầy cảm xúc, Lunéa mang đến
            những bó hoa được chăm chút bằng tâm huyết và kỹ thuật cắm hoa chuẩn boutique quốc tế.
          </p>
          <p>
            Mỗi thiết kế đều mang thông điệp riêng, giúp bạn gửi gắm sự trân trọng, tình yêu và lời chúc đẹp nhất đến
            người nhận.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  )
}
