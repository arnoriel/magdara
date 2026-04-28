export default function Footer() {
  return (
    <footer
      className="relative py-12"
      style={{
        background: 'var(--charcoal)',
        borderTop: '1px solid rgba(201,169,110,0.15)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <span className="font-script text-4xl" style={{ color: 'var(--gold)' }}>
              Magdara
            </span>
            <p
              className="font-sans font-light text-xs leading-loose mt-3 max-w-xs"
              style={{ color: 'rgba(245,237,227,0.5)' }}
            >
              A sanctuary of modest elegance. Handcrafted Syar'i dresses for the modern Muslimah, where faith meets contemporary couture.
            </p>
          </div>

          {/* Links */}
          <div>
            <h5
              className="text-[10px] uppercase tracking-[0.3em] mb-4"
              style={{ color: 'var(--gold)', opacity: 0.7 }}
            >
              Explore
            </h5>
            <ul className="space-y-2.5">
              {['Collections', 'Lookbook', 'Craftsmanship', 'About Us', 'Contact'].map(l => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase().replace(' ', '')}`}
                    className="font-sans text-xs font-light transition-colors duration-300"
                    style={{ color: 'rgba(245,237,227,0.5)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--gold-light)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(245,237,227,0.5)' }}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5
              className="text-[10px] uppercase tracking-[0.3em] mb-4"
              style={{ color: 'var(--gold)', opacity: 0.7 }}
            >
              Info
            </h5>
            <ul className="space-y-2.5">
              {['Size Guide', 'Care Instructions', 'Shipping Policy', 'Returns', 'Privacy Policy'].map(l => (
                <li key={l}>
                  <a
                    href="#"
                    className="font-sans text-xs font-light transition-colors duration-300"
                    style={{ color: 'rgba(245,237,227,0.5)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--gold-light)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(245,237,227,0.5)' }}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px mb-6"
          style={{ background: 'linear-gradient(to right, transparent, rgba(201,169,110,0.25), transparent)' }}
        />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          <p
            className="font-sans text-[11px]"
            style={{ color: 'rgba(245,237,227,0.3)' }}
          >
            © {new Date().getFullYear()} Magdara Modest Couture. All rights reserved.
          </p>
          <p
            className="font-script text-sm"
            style={{ color: 'rgba(201,169,110,0.4)' }}
          >
            Designed with love & devotion ✦
          </p>
        </div>
      </div>
    </footer>
  )
}
