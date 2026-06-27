import { Link } from 'react-router-dom'
import { RiShieldCheckLine, RiGithubFill, RiTwitterXFill, RiLinkedinFill } from 'react-icons/ri'

const footerLinks = {
  Product: [
    { label: 'Verify News', path: '/verify' },
    { label: 'Browse Feed', path: '/browse' },
    { label: 'Heatmap', path: '/heatmap' },
    { label: 'Leaderboard', path: '/leaderboard' },
  ],
  Company: [
    { label: 'About', path: '/about' },
    { label: 'How It Works', path: '/about' },
    { label: 'Contact', path: '/about' },
  ],
  Legal: [
    { label: 'Privacy Policy', path: '/about' },
    { label: 'Terms of Service', path: '/about' },
    { label: 'Cookie Policy', path: '/about' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#070913] mt-auto">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 bg-white/[0.04] border border-white/10 rounded-xl flex items-center justify-center shadow-lg shadow-sky-500/5">
                <RiShieldCheckLine className="text-[var(--color-neon-blue)] text-xl" />
              </div>
              <span className="text-2xl font-black font-heading tracking-wider text-white uppercase">
                BEACON
              </span>
            </Link>
            <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed max-w-sm mb-6">
              AI-powered truth verification engine. Detect fake news, verify claims,
              and explore verified journalism with our 5-agent analysis pipeline.
            </p>
            <div className="flex gap-3">
              {[RiGithubFill, RiTwitterXFill, RiLinkedinFill].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 border border-white/10 bg-white/[0.02] rounded-xl flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-bold font-heading uppercase tracking-widest text-white mb-6">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-[var(--color-text-tertiary)] hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--color-text-tertiary)] font-mono">
            © {new Date().getFullYear()} BEACON. BUILT TO FIGHT MISINFORMATION.
          </p>
          <p className="text-xs text-[var(--color-text-tertiary)] font-mono">
            POWERED BY AI • 5-AGENT VERIFICATION PIPELINE
          </p>
        </div>
      </div>
    </footer>
  )
}
