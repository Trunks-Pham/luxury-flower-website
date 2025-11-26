"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function SubscriptionPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-4xl mx-auto px-6 lg:px-8 py-20">
        <h1 className="font-serif text-3xl md:text-4xl text-foreground">Gói Hoa Định Kỳ Lunéa</h1>
        <p className="mt-4 text-muted-foreground">
          Dành cho khách hàng doanh nhân, văn phòng cao cấp và những người yêu hoa theo phong cách tinh tế.
        </p>

        <section className="mt-12 space-y-6 text-foreground">
          <p>
            Lunéa cung cấp dịch vụ hoa định kỳ theo tuần hoặc theo tháng, đảm bảo không gian sống – làm việc của bạn
            luôn tràn ngập hương sắc tự nhiên, sang trọng và được đổi mới liên tục.
          </p>
          <p>
            Mỗi tuần, đội ngũ nghệ nhân hoa thiết kế một phong cách hoàn toàn mới, phù hợp mùa vụ và bảng màu yêu thích
            của bạn.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  )
}
