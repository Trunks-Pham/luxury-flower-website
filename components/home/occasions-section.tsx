import Link from "next/link"

const occasions = [
  {
    id: "wedding",
    name: "Đám cưới",
    image: "/elegant-wedding-flowers-white-roses-luxury-minimal.jpg",
  },
  {
    id: "birthday",
    name: "Sinh nhật",
    image: "/birthday-flower-bouquet-elegant-luxury-minimal-pho.jpg",
  },
  {
    id: "corporate",
    name: "Sự kiện doanh nghiệp",
    image: "/corporate-event-flowers-elegant-minimal-arrangemen.jpg",
  },
]

export function OccasionsSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl md:text-4xl text-lunea-text">Dịp đặc biệt</h2>
          <p className="mt-4 text-muted-foreground">Hoa phù hợp cho mọi khoảnh khắc quan trọng</p>
        </div>

        {/* Occasions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {occasions.map((occasion) => (
            <Link
              key={occasion.id}
              href={`/occasions/${occasion.id}`}
              className="group relative aspect-[3/2] overflow-hidden rounded-2xl"
            >
              <img
                src={occasion.image || "/placeholder.svg"}
                alt={occasion.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-lunea-text/30 group-hover:bg-lunea-text/40 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="font-serif text-xl md:text-2xl text-white">{occasion.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
