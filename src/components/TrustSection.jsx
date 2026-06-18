import { useEffect, useRef, useState } from 'react';
import { Shield, Headphones, Globe, Target } from 'lucide-react';

const TrustSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: <Shield size={24} strokeWidth={1.5} />,
      title: 'Verified Talent',
      description: 'All freelancers are verified for quality and professionalism.',
    },
    {
      icon: <Headphones size={24} strokeWidth={1.5} />,
      title: 'Reliable Support',
      description: 'Secure transactions and dedicated support at every step.',
    },
    {
      icon: <Globe size={24} strokeWidth={1.5} />,
      title: 'Global Opportunities',
      description: 'Connect across borders and grow without limits.',
    },
    {
      icon: <Target size={24} strokeWidth={1.5} />,
      title: 'Professional Matching',
      description: 'The right talent for the right projects, every time.',
    },
  ];

  return (
    <section ref={sectionRef} className="w-full px-6 md:px-16 py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ color: '#0071CE', transitionDelay: '0s' }}
          >
            Built on Trust. <span style={{ color: '#000000' }}>Designed for Results.</span>
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`rounded-2xl p-6 text-center border border-gray-200 bg-white transition-all duration-700 hover:shadow-xl hover:-translate-y-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${0.1 + index * 0.1}s` }}
            >
              {/* Icon box with light blue background and blue icon */}
              <div className="flex justify-center mb-4">
                <div className="w-14 h-14 bg-[#EBF5FF] rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                  <div className="text-[#0071CE]">{feature.icon}</div>
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2" style={{ color: '#111827' }}>
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrustSection;