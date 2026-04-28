import { useState, useEffect } from 'react'
import { Menu, X, ShoppingBag } from 'lucide-react'

const navLinks = ['Collections', 'Craftsmanship', 'Lookbook', 'About', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'nav-glass py-3 shadow-sm' : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex flex-col items-start">
          <span className="font-script text-3xl leading-none" style={{ color: 'var(--gold)' }}>
            Magdara
          </span>
          <span className="font-display text-[9px] tracking-[0.35em] uppercase" style={{ color: 'var(--espresso-mid)' }}>
            Modest Couture
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="font-display text-sm tracking-widest uppercase transition-all duration-300 relative group"
                style={{ color: 'var(--espresso)', letterSpacing: '0.12em', fontSize: '0.78rem' }}
              >
                {link}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-px group-hover:w-full transition-all duration-300"
                  style={{ background: 'var(--gold)' }}
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="#collections"
            className="flex items-center gap-2 px-5 py-2.5 text-xs tracking-widest uppercase font-medium transition-all duration-300 border"
            style={{
              borderColor: 'var(--gold)',
              color: 'var(--gold-deep)',
              fontFamily: "'Jost', sans-serif",
              letterSpacing: '0.15em',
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
            <ShoppingBag size={14} />
            Shop Now
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          style={{ color: 'var(--espresso)' }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-400 overflow-hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ background: 'rgba(253,248,242,0.98)', backdropFilter: 'blur(20px)' }}
      >
        <div className="px-6 py-6 flex flex-col gap-5">
          {navLinks.map(link => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="font-display text-base tracking-widest uppercase"
              style={{ color: 'var(--espresso)', letterSpacing: '0.15em' }}
            >
              {link}
            </a>
          ))}
          <a
            href="#collections"
            onClick={() => setOpen(false)}
            className="mt-2 text-center py-3 text-xs tracking-widest uppercase border font-medium"
            style={{ borderColor: 'var(--gold)', color: 'var(--gold-deep)', letterSpacing: '0.15em' }}
          >
            Shop Now
          </a>
        </div>
      </div>
    </nav>
  )
}
