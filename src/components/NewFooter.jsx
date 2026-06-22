import { ArrowRight } from 'lucide-react'

function NewFooter() {

  const handleScrollToHero = (e) => {
    e.preventDefault()
    const section = document.getElementById('hero')
    if (section) section.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer
      className="w-full px-6 md:px-16 pt-16 pb-8"
      style={{ backgroundColor: '#0071CE' }}
    >
      <div className="max-w-6xl mx-auto">

        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12">

          {/* Column 1 — Logo + Tagline + Social */}
          <div className="flex flex-col gap-4">

            {/* Logo */}
            <div className="flex items-center gap-2">
              <img
                src="/Gigitright-White.png"
                alt="Gigitright Logo"
                className="h-8 w-auto"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            </div>

            {/* Tagline */}
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.8)' }}
            >
              Connecting African talent<br />to global opportunities.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <a
                href="https://www.linkedin.com/company/gigitright/"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity duration-200"
                style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" fill="white" />
                </svg>
              </a>

              <a
                href="https://x.com/gigitright"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity duration-200"
                style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/gigitright"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity duration-200"
                style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none" />
                </svg>
              </a>

              <a
                href="https://www.tiktok.com/@gigitright"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity duration-200"
                style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
                </svg>
              </a>

              <a
                href="https://www.facebook.com/share/1BdzkGb3jT/?mibextid=wwXIfr"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity duration-200"
                style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 — Navigate */}
          <div className="flex flex-col gap-4">
            <p
              className="font-bold text-base"
              style={{ color: '#ffffff' }}
            >
              Navigate
            </p>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="https://early.gigitright.com/freelancer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:opacity-70 transition-opacity duration-200"
                  style={{ color: 'rgba(255,255,255,0.8)' }}
                >
                  Freelancer Early Access
                </a>
              </li>
              <li>
                <a
                  href="https://early.gigitright.com/client/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:opacity-70 transition-opacity duration-200"
                  style={{ color: 'rgba(255,255,255,0.8)' }}
                >
                  Client Onboarding
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 — Company */}
          <div className="flex flex-col gap-4">
            <p
              className="font-bold text-base"
              style={{ color: '#ffffff' }}
            >
              Company
            </p>
            <ul className="flex flex-col gap-3">
              <li>
                <span
                  className="text-sm cursor-default"
                  style={{ color: 'rgba(255,255,255,0.8)' }}
                >
                  About Us
                </span>
              </li>
              <li>
                <a
                  href="mailto:hi@gigitright.com"
                  onClick={(e) => {
                    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
                    if (!isMobile) {
                      e.preventDefault()
                      window.open('https://mail.google.com/mail/?view=cm&to=hi@gigitright.com', '_blank')
                    }
                  }}
                  className="text-sm hover:opacity-70 transition-opacity duration-200"
                  style={{ color: 'rgba(255,255,255,0.8)' }}
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="https://early.gigitright.com/privacy-policy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm hover:opacity-70 transition-opacity duration-200"
                  style={{ color: 'rgba(255,255,255,0.8)' }}
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 — Get Early Access */}
          <div className="flex flex-col gap-4">
            <p
              className="font-bold text-base"
              style={{ color: '#ffffff' }}
            >
              Get Early Access
            </p>
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'rgba(255,255,255,0.8)' }}
            >
              Be the first to experience the future of freelance work.
            </p>
            <a
              href="#hero"
              onClick={handleScrollToHero}
              className="inline-flex items-center gap-2 font-bold text-sm px-6 py-3 rounded-full hover:opacity-90 transition-opacity duration-200 w-fit"
              style={{ backgroundColor: '#FACC15', color: '#111827' }}
            >
              Join Gigitright
              <ArrowRight size={16} strokeWidth={2} />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)' }} />

        {/* Bottom Row */}
        <div className="flex items-center justify-center pt-8">
          <p
            className="text-xs text-center"
            style={{ color: 'rgba(255,255,255,0.6)' }}
          >
            © 2026 Gigitright. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default NewFooter