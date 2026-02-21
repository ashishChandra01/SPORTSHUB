import React, { useState, useEffect } from 'react';

const Brands = () => {
  const [visibleLogos, setVisibleLogos] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  const brandLogos = [
    { name: "Nike", logo: "https://cdn.worldvectorlogo.com/logos/nike-11.svg" },
    { name: "Adidas", logo: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg" },
    { name: "Puma", logo: "https://cdn.worldvectorlogo.com/logos/puma-logo.svg" },
    { name: "New Balance", logo: "https://cdn.worldvectorlogo.com/logos/new-balance-2.svg" },
    { name: "Asics", logo: "https://cdn.worldvectorlogo.com/logos/asics-3.svg" },
    { name: "Converse", logo: "https://cdn.worldvectorlogo.com/logos/converse-logo.svg" },
    { name: "Vans", logo: "https://cdn.worldvectorlogo.com/logos/vans-2.svg" },
    { name: "Fila", logo: "https://cdn.worldvectorlogo.com/logos/fila-1.svg" },
    { name: "Champion", logo: "https://cdn.worldvectorlogo.com/logos/champion-5.svg" },
    { name: "Wilson", logo: "https://cdn.worldvectorlogo.com/logos/wilson-4.svg" },
  ];

  // Check for mobile viewport
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Create seamless loop with enough logos
  useEffect(() => {
    // For desktop: use 3 copies, for mobile: use 4 copies for smoother loop
    const copies = isMobile ? 4 : 3;
    const repeatedLogos = [];
    
    for (let i = 0; i < copies; i++) {
      repeatedLogos.push(...brandLogos);
    }
    
    setVisibleLogos(repeatedLogos);
  }, [isMobile]);

  return (
    <div className=" relative w-full bg-white border-t border-b border-gray-200 shadow-sm overflow-hidden group py-0 md:py-0">
      {/* Fade edges - only on desktop */}
      <div className="absolute left-0 top-0 h-full w-16 md:w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none hidden md:block"></div>
      <div className="absolute right-0 top-0 h-full w-16 md:w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none hidden md:block"></div>
      
      <div className="relative overflow-hidden py-2 md:py-3">
        <div 
          className="flex min-w-max"
          style={{
            animation: `scrollBrands ${isMobile ? '35s' : '40s'} linear infinite`,
            animationPlayState: 'running'
          }}
        >
          {visibleLogos.map((brand, index) => (
            <div 
              key={`${brand.name}-${index}`} 
              className="flex items-center justify-center min-w-[80px] sm:min-w-[100px] md:min-w-[120px] px-3 sm:px-4 md:px-6 h-12 md:h-14 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <img 
                src={brand.logo} 
                alt={brand.name}
                className="h-6 sm:h-7 md:h-8 w-auto max-w-[80px] sm:max-w-[90px] md:max-w-[100px] object-contain filter grayscale brightness-90 opacity-80 transition-all duration-300 group-hover:grayscale-0 group-hover:brightness-100 group-hover:opacity-100 group-hover:scale-105"
                loading="lazy"
                onError={(e) => {
                  e.target.style.display = 'none';
                  const parent = e.target.parentNode;
                  const fallback = document.createElement('span');
                  fallback.className = 'text-xs sm:text-sm font-bold text-gray-700 uppercase';
                  fallback.textContent = brand.name.charAt(0);
                  parent.appendChild(fallback);
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Inline CSS for animation */}
      <style jsx>{`
        @keyframes scrollBrands {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-100% / ${isMobile ? 4 : 3}));
          }
        }
        
        /* Pause animation on hover */
        .group:hover div[style*="animation"] {
          animation-play-state: paused;
        }
        
        /* Reduced motion preference */
        @media (prefers-reduced-motion: reduce) {
          .group:hover div[style*="animation"],
          div[style*="animation"] {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Brands;