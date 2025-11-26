"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-4xl mx-auto px-6 lg:px-8 py-20">
        <h1 className="font-serif text-3xl md:text-4xl text-foreground">Về Lunéa</h1>
        <p className="mt-4 text-muted-foreground">
          Thương hiệu hoa dành riêng cho giới thượng lưu Việt Nam – gắn liền với sự tinh tế, chuẩn mực và nghệ thuật.
        </p>

        <section className="mt-12 space-y-6 text-foreground">
          <p>
            Thành lập với triết lý “Sự sang trọng đến từ chi tiết”, Lunéa mang đến những thiết kế hoa chỉn chu từ chất
            lượng đến cảm xúc.
          </p>
          <p>
            Hoa tại Lunéa được tuyển chọn trực tiếp từ những nông trại đạt chuẩn quốc tế tại Đà Lạt, Ecuador, Hà Lan và
            Nhật Bản.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  )
}
