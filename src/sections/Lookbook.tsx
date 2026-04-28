import { useEffect, useRef, useState } from 'react'

const looks = [
  {
    src: 'https://cdn0-production-images-kly.akamaized.net/YVoP4wJaZdqfzOOr1_WLb24js5o=/469x625/smart/filters:quality(75):strip_icc():format(webp)/kly-media-production/medias/5339265/original/056806800_1757049538-Gamis_motif_bunga_7.jpg',
    alt: 'Noor Collection',
    label: 'Noor Al-Fajar',
    size: 'tall',
  },
  {
    src: 'https://elzatta.com/cdn/shop/files/ELZATTA-JANBASICGAMISAL-KHAWARIZMI-1273.jpg?v=1704783268&width=3169',
    alt: 'Bridal Syari',
    label: 'Jannati Bridal',
    size: 'short',
  },
  {
    src: 'https://batiksalma.com/wp-content/uploads/2024/07/720B1495-scaled.jpg',
    alt: 'Al Zahira',
    label: 'Al-Zahira Series',
    size: 'short',
  },
  {
    src: 'https://bdsingapore.com/img/800/w0p2xmfxb2diohdd/h0sGbAMd6yLriwVh0HAUOIoJvYW0LxQaGfPlWScDXNLQ.jpg',
    alt: 'Sakina Everyday',
    label: 'Sakina Daily',
    size: 'tall',
  },
  {
    src: 'https://www.resellerdropship.com/public/media/uploads/products/21879.1.jpg',
    alt: 'Elegant Abaya',
    label: 'Exclusive Couture',
    size: 'short',
  },
  {
    src: 'https://geela.id/cdn/shop/products/BRANDGEELA_WHITE_0614_4.jpg?v=1680055017',
    alt: 'Modest Wear',
    label: 'Modest Luxury',
    size: 'short',
  },
]

export default function Lookbook() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="lookbook"
      ref={sectionRef}
      className="py-24 md:py-32"
      style={{ background: 'var(--latte)' }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 reveal gap-4">
          <div>
            <p className="font-script text-2xl mb-1" style={{ color: 'var(--gold)' }}>
              Visual Stories
            </p>
            <h2
              className="font-display font-light text-4xl md:text-5xl"
              style={{ color: 'var(--espresso)' }}
            >
              The{' '}
              <span
                style={{
                  fontStyle: 'italic',
                  background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Lookbook
              </span>
            </h2>
          </div>
          <p
            className="font-sans font-light text-sm max-w-xs leading-relaxed"
            style={{ color: 'var(--espresso-mid)', opacity: 0.7 }}
          >
            A curated visual journey through our latest modest fashion editorials.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {looks.map((look, i) => (
            <div
              key={i}
              className="reveal break-inside-avoid relative overflow-hidden group cursor-pointer"
              style={{ animationDelay: `${i * 0.1}s`, border: '1px solid rgba(201,169,110,0.1)' }}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <img
                src={look.src}
                alt={look.alt}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{
                  height: look.size === 'tall' ? '380px' : '240px',
                  objectPosition: 'center top',
                }}
                onError={e => {
                  (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&q=80'
                }}
              />
              <div
                className="absolute inset-0 flex items-end transition-opacity duration-300"
                style={{
                  background: hoveredIdx === i
                    ? 'linear-gradient(to top, rgba(44,26,14,0.85) 0%, rgba(44,26,14,0.1) 60%, transparent 100%)'
                    : 'linear-gradient(to top, rgba(44,26,14,0.3) 0%, transparent 60%)',
                }}
              >
                <div
                  className="p-4 w-full translate-y-2 group-hover:translate-y-0 transition-transform duration-300"
                >
                  <span
                    className="font-display text-base"
                    style={{ color: hoveredIdx === i ? '#fff' : 'rgba(255,255,255,0.8)' }}
                  >
                    {look.label}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
