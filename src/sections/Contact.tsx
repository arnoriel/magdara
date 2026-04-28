import { useEffect, useRef, useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  const inputStyle = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(201,169,110,0.25)',
    color: '#fff',
    fontFamily: "'Jost', sans-serif",
    fontSize: '0.85rem',
    padding: '14px 16px',
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.3s',
  }

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, var(--espresso) 0%, #3a2010 60%, var(--espresso-mid) 100%)',
      }}
    >
      <div
        className="absolute top-0 left-0 w-full h-px"
        style={{ background: 'linear-gradient(to right, transparent, var(--gold), transparent)' }}
      />

      <div
        className="absolute right-0 top-0 bottom-0 w-1/3 opacity-5 hidden lg:block"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23c9a96e' fill-opacity='1'%3E%3Cpath d='M20 0L40 20 20 40 0 20z'/%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '40px',
        }}
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14 reveal">
          <p className="font-script text-2xl mb-1" style={{ color: 'var(--gold)' }}>
            Get in Touch
          </p>
          <h2
            className="font-display font-light text-4xl md:text-5xl"
            style={{ color: '#fff' }}
          >
            Order Your{' '}
            <span
              style={{
                fontStyle: 'italic',
                background: 'linear-gradient(135deg, var(--gold-deep), var(--gold-light))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Dream Dress
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <div className="reveal space-y-6">
            <p
              className="font-sans font-light text-sm leading-loose"
              style={{ color: 'rgba(245,237,227,0.7)' }}
            >
              Ready to create your perfect modest dress? We'd love to hear from you. Our team is here to guide you through our collections, help with custom orders, and answer any questions.
            </p>

            <div className="space-y-4 mt-8">
              {[
                { icon: MapPin, label: 'Atelier', value: 'Jakarta, Indonesia' },
                { icon: Phone, label: 'WhatsApp', value: '+62 812-xxxx-xxxx' },
                { icon: Mail, label: 'Email', value: 'hello@magdara.id' },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4">
                  <div
                    className="w-9 h-9 flex-shrink-0 flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))' }}
                  >
                    <item.icon size={15} color="#fff" />
                  </div>
                  <div>
                    <div
                      className="text-[10px] uppercase tracking-widest"
                      style={{ color: 'rgba(201,169,110,0.6)' }}
                    >
                      {item.label}
                    </div>
                    <div
                      className="font-display text-base"
                      style={{ color: 'var(--latte)' }}
                    >
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="pt-6 border-t" style={{ borderColor: 'rgba(201,169,110,0.15)' }}>
              <p
                className="text-[10px] uppercase tracking-widest mb-3"
                style={{ color: 'rgba(201,169,110,0.5)' }}
              >
                Follow us
              </p>
              <div className="flex gap-3">
                {['Instagram', 'TikTok', 'Pinterest'].map(s => (
                  <a
                    key={s}
                    href="#"
                    className="px-4 py-2 text-[10px] uppercase tracking-widest transition-all duration-300 hover:scale-105"
                    style={{
                      border: '1px solid rgba(201,169,110,0.3)',
                      color: 'var(--gold-light)',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(201,169,110,0.1)'
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLAnchorElement).style.background = 'transparent'
                    }}
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="reveal">
            {sent ? (
              <div
                className="h-full flex flex-col items-center justify-center gap-4 p-12 text-center"
                style={{ border: '1px solid rgba(201,169,110,0.2)', background: 'rgba(255,255,255,0.03)' }}
              >
                <div
                  className="w-14 h-14 flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))' }}
                >
                  <Send size={20} color="#fff" />
                </div>
                <p className="font-display text-xl" style={{ color: 'var(--gold-light)' }}>
                  Message Sent!
                </p>
                <p className="text-sm font-light" style={{ color: 'rgba(245,237,227,0.6)' }}>
                  We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    className="block text-[10px] uppercase tracking-widest mb-2"
                    style={{ color: 'rgba(201,169,110,0.6)' }}
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Aisyah Rahmawati"
                    style={inputStyle}
                    onFocus={e => {
                      (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(201,169,110,0.7)'
                    }}
                    onBlur={e => {
                      (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(201,169,110,0.25)'
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-[10px] uppercase tracking-widest mb-2"
                    style={{ color: 'rgba(201,169,110,0.6)' }}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    style={inputStyle}
                    onFocus={e => {
                      (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(201,169,110,0.7)'
                    }}
                    onBlur={e => {
                      (e.currentTarget as HTMLInputElement).style.borderColor = 'rgba(201,169,110,0.25)'
                    }}
                  />
                </div>
                <div>
                  <label
                    className="block text-[10px] uppercase tracking-widest mb-2"
                    style={{ color: 'rgba(201,169,110,0.6)' }}
                  >
                    Message / Order Details
                  </label>
                  <textarea
                    required
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your dream dress — collection, size, occasion..."
                    rows={5}
                    style={{ ...inputStyle, resize: 'none' }}
                    onFocus={e => {
                      (e.currentTarget as HTMLTextAreaElement).style.borderColor = 'rgba(201,169,110,0.7)'
                    }}
                    onBlur={e => {
                      (e.currentTarget as HTMLTextAreaElement).style.borderColor = 'rgba(201,169,110,0.25)'
                    }}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
                  style={{
                    background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))',
                    color: '#fff',
                  }}
                >
                  <Send size={14} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
