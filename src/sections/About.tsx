import { useEffect, useRef } from 'react'

const values = [
  { label: 'Modesty', text: 'Fashion that honors your faith and uplifts your spirit.' },
  { label: 'Quality', text: 'Only the finest fabrics and craftsmanship make it to you.' },
  { label: 'Identity', text: 'Empowering every Muslimah to express her unique beauty.' },
]

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null)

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
      id="about"
      ref={sectionRef}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{ background: 'var(--cream)' }}
    >
      {/* BG accent */}
      <div
        className="absolute inset-0 geo-bg pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Image */}
          <div className="reveal relative">
            <div
              className="relative overflow-hidden"
              style={{ border: '1px solid rgba(201,169,110,0.2)' }}
            >
              <img
                src="https://elzatta.com/cdn/shop/products/MTH02298.jpg?v=1660039269&width=2048"
                alt="About Magdara"
                className="w-full object-cover"
                style={{ height: '500px', objectPosition: 'center top' }}
                onError={e => {
                  (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=700&q=80'
                }}
              />

              {/* Gold frame accent */}
              <div
                className="absolute top-4 left-4 right-4 bottom-4 pointer-events-none"
                style={{ border: '1px solid rgba(201,169,110,0.3)' }}
              />
            </div>

            {/* Floating quote */}
            <div
              className="absolute -bottom-8 -right-4 lg:-right-8 p-6 max-w-[200px]"
              style={{
                background: 'linear-gradient(135deg, var(--espresso), var(--espresso-mid))',
                border: '1px solid rgba(201,169,110,0.25)',
              }}
            >
              <p
                className="font-display italic text-sm leading-relaxed"
                style={{ color: 'var(--latte)' }}
              >
                "Beauty in modesty is the highest form of elegance."
              </p>
              <div className="mt-2 h-px" style={{ background: 'var(--gold)', opacity: 0.5 }} />
              <p className="font-script text-sm mt-1" style={{ color: 'var(--gold)' }}>Magdara</p>
            </div>
          </div>

          {/* Right — Content */}
          <div className="pl-0 lg:pl-8 mt-12 lg:mt-0">
            <div className="reveal">
              <p className="font-script text-2xl mb-2" style={{ color: 'var(--gold)' }}>
                Our Story
              </p>
              <h2
                className="font-display font-light text-4xl md:text-5xl mb-6 leading-tight"
                style={{ color: 'var(--espresso)' }}
              >
                Born from{' '}
                <span
                  style={{
                    fontStyle: 'italic',
                    background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Faith
                  <br />& Beauty
                </span>
              </h2>

              <p
                className="font-sans font-light text-sm leading-loose mb-5"
                style={{ color: 'var(--espresso-mid)', opacity: 0.75 }}
              >
                Magdara was founded with a simple but powerful vision: every Muslimah deserves to dress in a way that honors her faith without sacrificing her sense of style. We are a team of passionate designers, artisans, and Muslim women who understand your daily reality.
              </p>
              <p
                className="font-sans font-light text-sm leading-loose mb-10"
                style={{ color: 'var(--espresso-mid)', opacity: 0.75 }}
              >
                From our atelier in Indonesia, we handcraft every piece with meticulous attention to detail — blending contemporary silhouettes with the timeless principles of Syar'i modest dressing, creating something truly extraordinary.
              </p>
            </div>

            {/* Values */}
            <div className="space-y-5">
              {values.map((v, i) => (
                <div
                  key={v.label}
                  className="reveal flex gap-4 items-start"
                  style={{ animationDelay: `${i * 0.15}s` }}
                >
                  <div
                    className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-xs font-display font-semibold"
                    style={{
                      background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))',
                      color: '#fff',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h4
                      className="font-display text-base mb-0.5"
                      style={{ color: 'var(--espresso)' }}
                    >
                      {v.label}
                    </h4>
                    <p
                      className="font-sans text-xs font-light"
                      style={{ color: 'var(--espresso-mid)', opacity: 0.7 }}
                    >
                      {v.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
