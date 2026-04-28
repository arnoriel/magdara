import { useEffect, useRef } from 'react'
import { Scissors, Star, Heart, Award } from 'lucide-react'

const features = [
  {
    icon: Scissors,
    title: 'Custom Tailoring',
    desc: 'Every dress is personally measured and crafted to your unique body, ensuring a flawless fit that flatters your figure.',
  },
  {
    icon: Star,
    title: 'Premium Fabrics',
    desc: 'We source only the finest chiffons, organzas, and silks — fabrics that drape beautifully and honor the spirit of Syar\'i modesty.',
  },
  {
    icon: Heart,
    title: 'Romantic Details',
    desc: 'Delicate lacework, hand-sewn beading, and intricate embroidery make every Magdara piece a wearable work of art.',
  },
  {
    icon: Award,
    title: 'Quality Guaranteed',
    desc: 'Each piece undergoes a rigorous quality check before it reaches your hands — because you deserve nothing less than perfection.',
  },
]

export default function Craftsmanship() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="craftsmanship"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden pattern-bg"
      style={{
        background: 'linear-gradient(160deg, var(--espresso) 0%, #3a2010 50%, var(--espresso-mid) 100%)',
      }}
    >
      {/* Decorative orb */}
      <div
        className="absolute -right-40 top-1/4 w-[600px] h-[600px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, var(--gold) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <div>
            <div className="reveal">
              <p className="font-script text-2xl mb-3" style={{ color: 'var(--gold)' }}>
                The Art of Modest Fashion
              </p>
              <h2
                className="font-display font-light text-4xl md:text-5xl mb-6 leading-tight"
                style={{ color: '#fff' }}
              >
                Crafted with{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, var(--gold-deep), var(--gold-light))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    fontStyle: 'italic',
                  }}
                >
                  Devotion
                </span>
              </h2>
              <p
                className="font-sans font-light text-sm leading-loose mb-8"
                style={{ color: 'rgba(245,237,227,0.7)', letterSpacing: '0.02em' }}
              >
                At Magdara, we believe modest fashion is not a limitation — it is an expression of grace, dignity, and profound beauty. Each dress begins as a sketch, evolves through masterful hands, and arrives as a statement of your identity.
              </p>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px flex-1" style={{ background: 'linear-gradient(to right, var(--gold), transparent)' }} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map((f, i) => (
                <div
                  key={f.title}
                  className="reveal p-5 transition-all duration-300 hover:-translate-y-1"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(201,169,110,0.15)',
                    animationDelay: `${i * 0.12}s`,
                  }}
                >
                  <div
                    className="w-9 h-9 flex items-center justify-center mb-3"
                    style={{
                      background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))',
                    }}
                  >
                    <f.icon size={16} color="#fff" />
                  </div>
                  <h4
                    className="font-display text-base mb-1.5"
                    style={{ color: 'var(--gold-light)' }}
                  >
                    {f.title}
                  </h4>
                  <p
                    className="text-xs leading-relaxed font-light"
                    style={{ color: 'rgba(245,237,227,0.6)' }}
                  >
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Image collage */}
          <div className="reveal relative hidden lg:block">
            <div className="relative">
              {/* Main image */}
              <div
                className="relative overflow-hidden float-anim"
                style={{ border: '1px solid rgba(201,169,110,0.25)' }}
              >
                <img
                  src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80&fit=crop"
                  alt="Craftsmanship"
                  className="w-full h-96 object-cover"
                  style={{ objectPosition: 'center top' }}
                  onError={e => {
                    (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80'
                  }}
                />
                <div className="img-overlay absolute inset-0" />
              </div>

              {/* Small overlay card */}
              <div
                className="absolute -bottom-6 -left-6 p-5 w-52"
                style={{
                  background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))',
                }}
              >
                <div className="font-display text-4xl font-semibold text-white">7+</div>
                <div className="font-sans text-xs text-white opacity-85 tracking-widest uppercase mt-1">
                  Years of Craft
                </div>
              </div>

              {/* Second small image */}
              <div
                className="absolute -top-6 -right-6 w-36 h-36 overflow-hidden"
                style={{ border: '2px solid rgba(201,169,110,0.4)' }}
              >
                <img
                  src="https://elzatta.com/cdn/shop/products/MTH02298.jpg?v=1660039269&width=2048"
                  alt="Detail"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: 'center top' }}
                  onError={e => {
                    (e.currentTarget as HTMLImageElement).src = 'https://www.static-src.com/wcsstore/Indraprastha/images/catalog/full/catalog-image/114/MTA-180591998/no_brand_gamis_rayon_wanita_terbaru_-_gamis_wanita_muslim_terbaru_-_baju_muslim_wanita_-_baju_lebaran_wanita_full01_uhe59eyd.jpg'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
