import { Truck, RefreshCcw, Award, Clock } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Chất lượng Premium",
    description: "Hoa tươi được nhập khẩu và tuyển chọn kỹ lưỡng mỗi ngày",
  },
  {
    icon: Truck,
    title: "Giao hàng tận nơi",
    description: "Miễn phí giao hàng nội thành trong vòng 2 giờ",
  },
  {
    icon: RefreshCcw,
    title: "Đổi trả dễ dàng",
    description: "Hoàn tiền 100% nếu hoa không đạt tiêu chuẩn",
  },
  {
    icon: Clock,
    title: "Phục vụ 24/7",
    description: "Đội ngũ tư vấn sẵn sàng hỗ trợ mọi lúc",
  },
]

export function WhyLunea() {
  return (
    <section className="py-20 lg:py-28 bg-lunea-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl md:text-4xl text-lunea-text">Vì sao chọn Lunéa</h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 mb-5">
                <feature.icon className="h-6 w-6 text-lunea-text" strokeWidth={1.5} />
              </div>
              <h3 className="text-sm font-medium text-lunea-text mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
