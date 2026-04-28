import { useEffect, useRef } from 'react'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleParallax = () => {
      if (!heroRef.current) return
      const scrolled = window.scrollY
      const bg = heroRef.current.querySelector('.hero-bg') as HTMLElement
      if (bg) bg.style.transform = `translateY(${scrolled * 0.35}px)`
    }
    window.addEventListener('scroll', handleParallax)
    return () => window.removeEventListener('scroll', handleParallax)
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="hero-bg absolute inset-0 scale-110"
        style={{
          background: 'linear-gradient(160deg, #2c1a0e 0%, #4a2e1a 40%, #3a2414 70%, #2c1a0e 100%)',
        }}
      />

      {/* Unsplash Overlay Image */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1800&q=80&fit=crop')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center top',
          mixBlendMode: 'luminosity',
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0" style={{ background: 'rgba(26,9,2,0.55)' }} />

      {/* Geometric decorations */}
      <div
        className="absolute top-24 right-12 w-64 h-64 opacity-10 spin-slow hidden lg:block"
        style={{
          border: '1px solid var(--gold)',
          borderRadius: '50%',
        }}
      />
      <div
        className="absolute top-32 right-20 w-48 h-48 opacity-8 spin-slow hidden lg:block"
        style={{
          border: '1px solid var(--gold-light)',
          transform: 'rotate(45deg)',
        }}
      />
      <div
        className="absolute bottom-32 left-12 w-40 h-40 opacity-10 hidden lg:block"
        style={{
          border: '1px solid var(--gold)',
          transform: 'rotate(12deg)',
        }}
      />

      {/* Gold orb glow */}
      <div
        className="absolute"
        style={{
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(201,169,110,0.12) 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <p
          className="font-script text-2xl mb-4 fade-in-up"
          style={{ color: 'var(--gold-light)', animationDelay: '0.1s', opacity: 0 }}
        >
          Where Modesty Meets Luxury
        </p>

        <div
          className="mb-4 fade-in-up"
          style={{ animationDelay: '0.3s', opacity: 0 }}
        >
          <div
            className="inline-flex items-center gap-3 mb-6"
          >
            <span className="h-px w-14" style={{ background: 'var(--gold)', display: 'inline-block' }} />
            <span
              className="font-display text-xs uppercase tracking-[0.4em]"
              style={{ color: 'var(--latte-mid)' }}
            >
              Contemporary · Romantic · Syar'i
            </span>
            <span className="h-px w-14" style={{ background: 'var(--gold)', display: 'inline-block' }} />
          </div>
        </div>

        <h1
          className="font-display font-light leading-[1.05] mb-6 fade-in-up"
          style={{
            fontSize: 'clamp(3.2rem, 8vw, 7rem)',
            color: '#fff',
            animationDelay: '0.4s',
            opacity: 0,
          }}
        >
          Dress with{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, var(--gold-deep), var(--gold), var(--gold-light))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontStyle: 'italic',
            }}
          >
            Grace
          </span>
          <br />& Elegance
        </h1>

        <p
          className="font-sans font-light text-base md:text-lg max-w-xl mx-auto mb-10 fade-in-up leading-relaxed"
          style={{
            color: 'rgba(253,248,242,0.75)',
            animationDelay: '0.6s',
            opacity: 0,
            letterSpacing: '0.02em',
          }}
        >
          Handcrafted modest dresses that celebrate your faith and femininity — designed for the modern Muslimah who refuses to compromise on style.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center fade-in-up"
          style={{ animationDelay: '0.75s', opacity: 0 }}
        >
          <a
            href="#collections"
            className="btn-pulse px-9 py-4 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))',
              color: '#fff',
              fontFamily: "'Jost', sans-serif",
            }}
          >
            Explore Collections
          </a>
          <a
            href="#craftsmanship"
            className="px-9 py-4 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:scale-105"
            style={{
              border: '1px solid rgba(201,169,110,0.6)',
              color: 'var(--gold-light)',
              fontFamily: "'Jost', sans-serif",
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.background = 'rgba(201,169,110,0.1)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement
              el.style.background = 'transparent'
            }}
          >
            Our Story
          </a>
        </div>

        {/* Stats */}
        <div
          className="mt-16 grid grid-cols-3 gap-8 max-w-sm mx-auto fade-in-up"
          style={{ animationDelay: '0.95s', opacity: 0 }}
        >
          {[
            { value: '200+', label: 'Designs' },
            { value: '4K+', label: 'Happy Clients' },
            { value: '100%', label: 'Handcrafted' },
          ].map(item => (
            <div key={item.label} className="text-center">
              <div
                className="font-display font-semibold text-2xl"
                style={{ color: 'var(--gold)' }}
              >
                {item.value}
              </div>
              <div
                className="text-[10px] uppercase tracking-widest mt-1"
                style={{ color: 'rgba(253,248,242,0.55)' }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#marquee"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-300 hover:opacity-70"
        style={{ color: 'rgba(201,169,110,0.7)' }}
      >
        <span className="text-[9px] uppercase tracking-[0.3em]" style={{ color: 'rgba(253,248,242,0.5)' }}>
          Scroll
        </span>
        <ChevronDown size={18} className="animate-bounce" />
      </a>
    </section>
  )
}
