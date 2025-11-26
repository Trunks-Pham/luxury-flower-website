"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-4xl mx-auto px-6 lg:px-8 py-20">
        <h1 className="font-serif text-3xl md:text-4xl text-foreground">Liên Hệ</h1>

        <section className="mt-12 space-y-6 text-foreground">
          <p>Email: support@lunea.vn</p>
          <p>Hotline VIP: 0909 999 888</p>
          <p>Instagram: @lunea.flowers</p>
        </section>
      </main>
      <Footer />
    </div>
  )
}
