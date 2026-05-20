const NAV_COLS = [
  {
    heading: 'Product',
    links: ['Features', 'How It Works', 'Tones Library', 'Changelog'],
  },
  {
    heading: 'Company',
    links: ['About', 'Blog', 'Privacy Policy', 'Terms of Use'],
  },
]

const SOCIAL = [
  { label: 'Twitter / X', href: '#' },
  { label: 'Discord', href: '#' },
  { label: 'GitHub', href: '#' },
]

export default function Footer() {
  return (
    <footer
      className="relative pt-16 pb-10 px-6 md:px-16 overflow-hidden"
      style={{
        background: '#030309',
        borderTop: '1px solid rgba(0,212,255,0.08)',
        borderRadius: '3.5rem 3.5rem 0 0',
        marginTop: '-3.5rem',
      }}
    >
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[1px] pointer-events-none"
        style={{ background: 'linear-gradient(to right, transparent, rgba(0,212,255,0.4), transparent)' }} />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">
          {/* Brand col */}
          <div className="md:col-span-2">
            <p className="font-sora font-extrabold text-xl tracking-wider text-cyan-brand text-glow mb-2">
              BRAINROTIFY
            </p>
            <p className="font-mono text-xs text-ghost/30 tracking-widest uppercase mb-6">
              Text with personality.
            </p>
            <p className="font-sora text-sm text-ghost/40 leading-relaxed max-w-xs">
              The AI text transformer built for the internet generation. Paste anything. Pick a tone. Watch it transform.
            </p>

            {/* Social links */}
            <div className="flex gap-4 mt-8">
              {SOCIAL.map(s => (
                <a key={s.label} href={s.href}
                  data-cursor="btn"
                  className="font-mono text-xs text-ghost/30 hover:text-cyan-brand transition-colors duration-200 tracking-wider">
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {NAV_COLS.map(col => (
            <div key={col.heading}>
              <p className="font-mono text-[10px] text-ghost/30 tracking-[0.25em] uppercase mb-5">
                {col.heading}
              </p>
              <ul className="space-y-3">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" data-cursor="text"
                      className="font-sora text-sm text-ghost/40 hover:text-ghost/80 transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/5 mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* System status */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full"
            style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid rgba(0,212,255,0.1)' }}>
            <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" style={{ background: '#34D399' }} />
            <span className="font-mono text-[10px] text-ghost/40 tracking-widest uppercase">
              All Systems Operational
            </span>
          </div>

          {/* Copyright */}
          <p className="font-mono text-[10px] text-ghost/25 tracking-wider">
            © {new Date().getFullYear()} Brainrotify. Built for the terminally online.
          </p>
        </div>
      </div>
    </footer>
  )
}
