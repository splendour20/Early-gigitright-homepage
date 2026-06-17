import { ArrowRight } from 'lucide-react'

function Navbar() {
  const handleScrollToRoleChoice = () => {
    const section = document.getElementById('hero')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="w-full bg-white border-b border-gray-100 shadow-sm">
      <div className="flex items-center justify-between px-6 md:px-10 py-4">

        {/* Logo */}
        <div className="flex items-center">
          <img
            src="/Gigitright-Full-logo.png"
            alt="Gigitright Logo"
            className="h-8 w-auto"
          />
        </div>

        {/* CTA Button - now scrolls to RoleChoice section */}
        <button
          onClick={handleScrollToRoleChoice}
          className="flex items-center gap-2 font-semibold text-sm px-6 py-3 rounded-full transition-opacity duration-200 hover:opacity-90 cursor-pointer"
          style={{ backgroundColor: '#FACC15', color: '#111827', border: 'none' }}
        >
          Join Gigitright
          <ArrowRight size={16} strokeWidth={2} />
        </button>

      </div>
    </nav>
  )
}

export default Navbar