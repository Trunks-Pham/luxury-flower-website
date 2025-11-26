export function HeroSection() {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src="/kerri-shaver-xepikEyPgmI-unsplash.jpg" alt="Lunéa - Hoa tươi cao cấp" className="w-full h-full object-cover" />
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-lunea-text/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight text-balance">
          <span className="italic">Tinh tế</span> trong từng cánh hoa
        </h1>
        <p className="mt-6 text-lg md:text-xl text-white/80 font-light max-w-xl mx-auto">
          Boutique hoa tươi dành riêng cho giới thượng lưu Việt Nam
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/collections"
            className="px-8 py-3.5 border border-white text-white text-sm font-medium hover:bg-white hover:text-lunea-text transition-all duration-300"
          >
            Khám phá bộ sưu tập
          </a>
        </div>
      </div>
    </section>
  )
}
