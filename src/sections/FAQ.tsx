import { useState, useEffect, useRef } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'Do you offer custom sizing for all dresses?',
    a: 'Yes! All Magdara dresses are made-to-measure. We take your specific measurements to ensure a perfect, flattering fit — no matter your body type.',
  },
  {
    q: 'How long does production take?',
    a: 'Standard orders take 14–21 business days. Bridal and premium pieces may take up to 30 days. Rush orders are available on request.',
  },
  {
    q: 'What fabrics do you use?',
    a: 'We use only premium-grade chiffon, georgette, organza, satin, and silk — all selected for their beautiful drape, breathability, and modest coverage.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes, we ship worldwide. Orders to Southeast Asia typically arrive in 3–5 days, while international orders take 7–14 days.',
  },
  {
    q: 'Can I request a specific color or design modification?',
    a: 'Absolutely. We love custom requests. Simply contact us via WhatsApp or email and our design team will work with you to create something unique.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)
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
      ref={sectionRef}
      className="py-24 md:py-32"
      style={{ background: 'var(--latte)' }}
    >
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14 reveal">
          <p className="font-script text-2xl mb-1" style={{ color: 'var(--gold)' }}>
            Questions?
          </p>
          <h2
            className="font-display font-light text-4xl md:text-5xl"
            style={{ color: 'var(--espresso)' }}
          >
            Frequently{' '}
            <span
              style={{
                fontStyle: 'italic',
                background: 'linear-gradient(135deg, var(--gold-deep), var(--gold))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Asked
            </span>
          </h2>
        </div>

        <div className="space-y-0 reveal">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="accordion-item"
            >
              <button
                className="w-full flex items-center justify-between py-5 text-left gap-4"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span
                  className="font-display text-base md:text-lg"
                  style={{ color: open === i ? 'var(--gold-deep)' : 'var(--espresso)' }}
                >
                  {faq.q}
                </span>
                <span
                  className="flex-shrink-0 w-7 h-7 flex items-center justify-center transition-all duration-300"
                  style={{
                    background: open === i ? 'var(--gold)' : 'transparent',
                    border: `1px solid ${open === i ? 'var(--gold)' : 'rgba(201,169,110,0.4)'}`,
                    color: open === i ? '#fff' : 'var(--gold)',
                  }}
                >
                  {open === i ? <Minus size={13} /> : <Plus size={13} />}
                </span>
              </button>
              <div
                className="overflow-hidden transition-all duration-400"
                style={{ maxHeight: open === i ? '200px' : '0' }}
              >
                <p
                  className="pb-5 text-sm font-light leading-relaxed pr-8"
                  style={{ color: 'var(--espresso-mid)', opacity: 0.75 }}
                >
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
