import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-lunea-card border-t border-border mt-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h2 className="font-serif text-2xl text-lunea-text mb-4">Lunéa</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Tinh tế trong từng cánh hoa. Boutique hoa tươi dành riêng cho giới thượng lưu Việt Nam.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-medium text-lunea-text mb-4">Khám phá</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/collections"
                  className="text-sm text-muted-foreground hover:text-lunea-gold transition-colors"
                >
                  Bộ sưu tập
                </Link>
              </li>
              <li>
                <Link
                  href="/occasions"
                  className="text-sm text-muted-foreground hover:text-lunea-gold transition-colors"
                >
                  Dịp đặc biệt
                </Link>
              </li>
              <li>
                <Link
                  href="/subscription"
                  className="text-sm text-muted-foreground hover:text-lunea-gold transition-colors"
                >
                  Đặt định kỳ
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-lunea-gold transition-colors">
                  Về Lunéa
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-medium text-lunea-text mb-4">Hỗ trợ</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/shipping"
                  className="text-sm text-muted-foreground hover:text-lunea-gold transition-colors"
                >
                  Giao hàng
                </Link>
              </li>
              <li>
                <Link href="/returns" className="text-sm text-muted-foreground hover:text-lunea-gold transition-colors">
                  Đổi trả
                </Link>
              </li>
              <li>
                <Link href="/care" className="text-sm text-muted-foreground hover:text-lunea-gold transition-colors">
                  Hướng dẫn chăm sóc
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-muted-foreground hover:text-lunea-gold transition-colors">
                  Liên hệ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-medium text-lunea-text mb-4">Liên hệ</h3>
            <ul className="space-y-3">
              <li className="text-sm text-muted-foreground">Hotline: 1900 8888</li>
              <li className="text-sm text-muted-foreground">Email: hello@lunea.vn</li>
              <li className="text-sm text-muted-foreground">8:00 - 22:00, Thứ 2 - Chủ nhật</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">© 2025 Lunéa. Tất cả quyền được bảo lưu.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-xs text-muted-foreground hover:text-lunea-gold transition-colors">
              Chính sách bảo mật
            </Link>
            <Link href="/terms" className="text-xs text-muted-foreground hover:text-lunea-gold transition-colors">
              Điều khoản sử dụng
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
