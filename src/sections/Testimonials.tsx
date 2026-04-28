import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

const reviews = [
  {
    name: 'Aisyah Rahmawati',
    city: 'Jakarta',
    rating: 5,
    text: 'Magdara has completely changed how I think about modest fashion. My Jannati bridal dress was an absolute dream — every guest couldn\'t stop complimenting it. The quality is extraordinary.',
    initials: 'AR',
  },
  {
    name: 'Fatimah Al-Zahra',
    city: 'Surabaya',
    rating: 5,
    text: 'I\'ve ordered three pieces from Magdara\'s Sakina collection and each one fits perfectly. The custom measurements service is incredibly precise and the fabric is so premium.',
    initials: 'FA',
  },
  {
    name: 'Siti Nurhaliza',
    city: 'Bandung',
    rating: 5,
    text: 'As a fashion blogger, I\'ve tried many modest brands. Magdara stands at a different level entirely. The romantic details and the contemporary cut — perfect balance of Syar\'i and stylish.',
    initials: 'SN',
  },
  {
    name: 'Khadijah Putri',
    city: 'Medan',
    rating: 5,
    text: 'From ordering to delivery, the experience was seamless. The Noor Al-Fajar dress I ordered arrived beautifully packaged and exceeded every expectation.',
    initials: 'KP',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const prev = () => setActive(a => (a - 1 + reviews.length) % reviews.length)
  const next = () => setActive(a => (a + 1) % reviews.length)

  const r = reviews[active]

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 relative overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, var(--espresso) 0%, var(--espresso-mid) 100%)',
      }}
    >
      {/* Decorative */}
      <div
        className="absolute top-0 left-0 w-full h-px"
        style={{ background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-full h-px"
        style={{ background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }}
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-5"
        style={{ background: 'radial-gradient(circle, var(--gold) 0%, transparent 70%)' }}
      />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="reveal">
          <p className="font-script text-2xl mb-2" style={{ color: 'var(--gold)' }}>
            What They Say
          </p>
          <h2
            className="font-display font-light text-4xl md:text-5xl mb-16"
            style={{ color: '#fff' }}
          >
            Loved by{' '}
            <span
              style={{
                fontStyle: 'italic',
                background: 'linear-gradient(135deg, var(--gold-deep), var(--gold-light))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Thousands
            </span>
          </h2>
        </div>

        {/* Quote */}
        <div className="reveal mb-10">
          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: r.rating }).map((_, i) => (
              <Star key={i} size={16} fill="var(--gold)" color="var(--gold)" />
            ))}
          </div>

          {/* Big quote mark */}
          <div
            className="font-display text-8xl leading-none mb-4 opacity-25 select-none"
            style={{ color: 'var(--gold)' }}
          >
            "
          </div>

          <p
            className="font-display italic text-lg md:text-2xl font-light leading-relaxed mb-8 px-4"
            style={{ color: 'rgba(253,248,242,0.88)' }}
          >
            {r.text}
          </p>

          {/* Author */}
          <div className="flex items-center justify-center gap-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-semibold"
              style={{
                background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))',
                color: '#fff',
              }}
            >
              {r.initials}
            </div>
            <div className="text-left">
              <div className="font-display text-base" style={{ color: 'var(--gold-light)' }}>
                {r.name}
              </div>
              <div className="text-xs tracking-widest uppercase" style={{ color: 'rgba(253,248,242,0.45)' }}>
                {r.city}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="w-10 h-10 flex items-center justify-center border transition-all duration-300 hover:scale-110"
            style={{ borderColor: 'rgba(201,169,110,0.4)', color: 'var(--gold)' }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(201,169,110,0.1)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent'
            }}
          >
            <ChevronLeft size={16} />
          </button>

          <div className="flex gap-2">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className="transition-all duration-300"
                style={{
                  width: i === active ? '24px' : '6px',
                  height: '6px',
                  background: i === active ? 'var(--gold)' : 'rgba(201,169,110,0.3)',
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 flex items-center justify-center border transition-all duration-300 hover:scale-110"
            style={{ borderColor: 'rgba(201,169,110,0.4)', color: 'var(--gold)' }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(201,169,110,0.1)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent'
            }}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
