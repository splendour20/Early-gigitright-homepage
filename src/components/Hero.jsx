import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Laptop, Briefcase } from 'lucide-react'

const FREELANCER_LINK = "https://early.gigitright.com/freelancer"
const CLIENT_LINK = "https://early.gigitright.com/client/"

function Hero() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="w-full flex items-center justify-center text-center px-6 py-20 relative overflow-hidden"
      style={{ backgroundColor: '#F0F4FA' }}
    >

      {/* Dot Grid Left */}
      <div
        className="absolute left-0 top-0 w-56 h-56 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle, #93C5FD 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* Dot Grid Right bottom */}
      <div
        className="absolute right-0 bottom-0 w-56 h-56 opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle, #93C5FD 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* Large Circle Decoration Right */}
      <div
        className="absolute -right-24 top-1/3 w-72 h-72 rounded-full opacity-20"
        style={{ backgroundColor: '#BFDBFE' }}
      />

      {/* Large Circle Decoration Left */}
      <div
        className="absolute -left-24 bottom-1/3 w-72 h-72 rounded-full opacity-10"
        style={{ backgroundColor: '#BFDBFE' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-5">

        {/* Heading */}
        <h1
          className="font-bold text-4xl md:text-7xl leading-tight"
          style={{
            color: '#111827',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.9s ease 0s, transform 0.9s ease 0s',
          }}
        >
          Choose Your{' '}
          <br />
          <span style={{ color: '#0071CE' }}>Gigitright</span> Path
        </h1>

        {/* Subtext */}
        <p
          className="text-sm md:text-base leading-relaxed max-w-md"
          style={{
            color: '#6B7280',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s',
          }}
        >
          Gigitright connects skilled African freelancers with businesses
          and clients looking for trusted, reliable talent.
        </p>

        {/* Select Text */}
        <p
          className="text-sm md:text-base font-bold"
          style={{
            color: '#0071CE',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.9s ease 0.4s, transform 0.9s ease 0.4s',
          }}
        >
          Select where you want to begin.
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 w-full max-w-2xl">

          {/* Freelancer Card */}
          <div
            className="flex flex-col items-center gap-5 p-8 rounded-2xl"
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #E5E7EB',
              boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.9s ease 0.5s, transform 0.9s ease 0.5s, box-shadow 0.3s ease',
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-6px)'
              e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.15)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,0,0,0.06)'
            }}
          >
            {/* Icon */}
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#EBF5FF' }}
            >
              <Laptop size={40} strokeWidth={1.5} style={{ color: '#0071CE' }} />
            </div>

            {/* Title */}
            <h2
              className="font-bold text-2xl"
              style={{ color: '#0071CE', fontStyle: 'italic' }}
            >
              I'm a Freelancer
            </h2>

            {/* Description */}
            <p
              className="text-sm leading-relaxed text-center"
              style={{ color: '#6B7280' }}
            >
              Join our network of skilled professionals and unlock global opportunities.
            </p>

            {/* Button */}
            <a
              href={FREELANCER_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 font-semibold text-sm px-6 py-4 rounded-xl hover:opacity-90 transition-opacity duration-200"
              style={{ backgroundColor: '#0071CE', color: '#ffffff' }}
            >
              Get Started
              <ArrowRight size={16} strokeWidth={2} />
            </a>
          </div>

          {/* Client Card */}
          <div
            className="flex flex-col items-center gap-5 p-8 rounded-2xl"
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #E5E7EB',
              boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.9s ease 0.65s, transform 0.9s ease 0.65s, box-shadow 0.3s ease',
              cursor: 'pointer',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-6px)'
              e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.15)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 4px 24px rgba(0,0,0,0.06)'
            }}
          >
            {/* Icon */}
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#FFF8E1' }}
            >
              <Briefcase size={40} strokeWidth={1.5} style={{ color: '#FACC15' }} />
            </div>

            {/* Title */}
            <h2
              className="font-bold text-2xl"
              style={{ color: '#0071CE', fontStyle: 'italic' }}
            >
              I'm a Client
            </h2>

            {/* Description */}
            <p
              className="text-sm leading-relaxed text-center"
              style={{ color: '#6B7280' }}
            >
              Find trusted African talent and get your projects done right.
            </p>

            {/* Button */}
            <a
              href={CLIENT_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 font-semibold text-sm px-6 py-4 rounded-xl hover:opacity-90 transition-opacity duration-200"
              style={{ backgroundColor: '#FACC15', color: '#111827' }}
            >
              Get Started
              <ArrowRight size={16} strokeWidth={2} />
            </a>
          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero