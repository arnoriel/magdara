import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'

const collections = [
  {
    name: 'Noor Al-Fajar',
    subtitle: 'Dawn Collection',
    desc: 'Soft silhouettes in ivory and blush tones, perfect for special occasions and formal gatherings.',
    tag: 'New Arrival',
    img: 'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/584f698af6ba45d69f6d9745f1e3e4cb~tplv-aphluv4xwc-crop-webp:1080:1080.webp?dr=15592&t=555f072d&ps=933b5bde&shp=8dbd94bf&shcp=e1be8f53&idc=my3&from=2378011839',
  },
  {
    name: 'Al-Zahira',
    subtitle: 'The Radiant Series',
    desc: 'Statement abayas adorned with delicate embroidery and luxurious textures for the modern Muslimah.',
    tag: 'Bestseller',
    img: 'https://id-everbestshoes-cdn.ascentismedia.com/SharedImages/Public/files/BLOG/2023/Baju%20Gamis/1.jpg',
  },
  {
    name: 'Jannati',
    subtitle: 'Paradise Bridal',
    desc: 'Our most exclusive bridal collection — intricate beadwork and flowing fabrics for your sacred day.',
    tag: 'Exclusive',
    img: 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/MTA-181775708/bayleaf-id_bayleaf-id_zelena_long_sleeve_maxi_dress_-_dress_gamis_wanita_busui_full06_0jytufa.jpg',
  },
  {
    name: 'Sakina',
    subtitle: 'Everyday Modest',
    desc: 'Effortlessly elegant daily wear. Comfortable, breathable, and perfectly modest for all occasions.',
    tag: 'Classic',
    img: 'https://cdn0-production-images-kly.akamaized.net/YVoP4wJaZdqfzOOr1_WLb24js5o=/469x625/smart/filters:quality(75):strip_icc():format(webp)/kly-media-production/medias/5339265/original/056806800_1757049538-Gamis_motif_bunga_7.jpg',
  },
]

export default function Collections() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    const reveals = sectionRef.current?.querySelectorAll('.reveal')
    reveals?.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="py-24 md:py-32 relative geo-bg"
      style={{ background: 'var(--cream)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <p
            className="font-script text-2xl mb-2"
            style={{ color: 'var(--gold)' }}
          >
            Curated for you
          </p>
          <h2
            className="font-display font-light text-4xl md:text-6xl mb-4"
            style={{ color: 'var(--espresso)' }}
          >
            Our{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, var(--gold-deep), var(--gold), var(--gold-light))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                fontStyle: 'italic',
              }}
            >
              Collections
            </span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-16" style={{ background: 'linear-gradient(to right, transparent, var(--gold))' }} />
            <span style={{ color: 'var(--gold)', fontSize: '10px' }}>✦</span>
            <div className="h-px w-16" style={{ background: 'linear-gradient(to left, transparent, var(--gold))' }} />
          </div>
          <p
            className="mt-4 font-sans font-light text-base max-w-lg mx-auto leading-relaxed"
            style={{ color: 'var(--espresso-mid)', opacity: 0.7 }}
          >
            Each collection is thoughtfully crafted to honor your faith while celebrating your unique beauty.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {collections.map((col, i) => (
            <div
              key={col.name}
              className={`reveal shimmer-card group relative overflow-hidden cursor-pointer`}
              style={{
                animationDelay: `${i * 0.15}s`,
                border: '1px solid rgba(201,169,110,0.15)',
              }}
            >
              {/* Image */}
              <div className="relative h-72 md:h-80 overflow-hidden">
                <img
                  src={col.img}
                  alt={col.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  style={{ objectPosition: 'center top' }}
                  onError={e => {
                    const img = e.currentTarget
                    img.src = `https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80&fit=crop`
                  }}
                />
                <div className="img-overlay absolute inset-0" />

                {/* Tag */}
                <span
                  className="absolute top-4 left-4 px-3 py-1 text-[10px] uppercase tracking-widest font-medium"
                  style={{
                    background: 'var(--gold)',
                    color: 'var(--espresso)',
                  }}
                >
                  {col.tag}
                </span>
              </div>

              {/* Content */}
              <div
                className="p-6"
                style={{ background: 'var(--warm-white)' }}
              >
                <p
                  className="font-sans text-[10px] uppercase tracking-[0.3em] mb-1"
                  style={{ color: 'var(--gold)' }}
                >
                  {col.subtitle}
                </p>
                <h3
                  className="font-display text-2xl font-medium mb-2"
                  style={{ color: 'var(--espresso)' }}
                >
                  {col.name}
                </h3>
                <p
                  className="font-sans font-light text-sm leading-relaxed mb-4"
                  style={{ color: 'var(--espresso-mid)', opacity: 0.72 }}
                >
                  {col.desc}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-medium transition-all duration-300 group-hover:gap-3"
                  style={{ color: 'var(--gold-deep)' }}
                >
                  View Collection <ArrowRight size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12 reveal">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-10 py-4 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:scale-105 border"
            style={{
              borderColor: 'var(--gold)',
              color: 'var(--gold-deep)',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.background = 'var(--gold)'
              el.style.color = '#fff'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.background = 'transparent'
              el.style.color = 'var(--gold-deep)'
            }}
          >
            View All Collections <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}
