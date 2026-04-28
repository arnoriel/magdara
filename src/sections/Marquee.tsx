const items = [
  'Contemporary Modest Fashion',
  'Handcrafted With Love',
  'Syar\'i & Stylish',
  'Premium Fabrics',
  'Custom Sizing',
  'Romantic Elegance',
  'Modern Muslimah',
  'Luxury Modest Wear',
]

export default function Marquee() {
  return (
    <div
      id="marquee"
      className="py-4 overflow-hidden relative"
      style={{
        background: 'linear-gradient(135deg, var(--espresso), var(--espresso-mid))',
        borderTop: '1px solid rgba(201,169,110,0.2)',
        borderBottom: '1px solid rgba(201,169,110,0.2)',
      }}
    >
      <div className="marquee-inner">
        {[...items, ...items].map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-8 px-8 whitespace-nowrap"
          >
            <span
              className="font-display italic text-sm tracking-widest"
              style={{ color: 'var(--latte-mid)' }}
            >
              {item}
            </span>
            <span style={{ color: 'var(--gold)', fontSize: '10px' }}>✦</span>
          </div>
        ))}
      </div>
    </div>
  )
}
