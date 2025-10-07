import { useState, useEffect, useRef } from 'react';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

const websites = [
  {
    url: 'https://automark.lt/',
    name: 'Automark.lt',
    description: 'Auto parts & services website',
    pages: 1,
    timeline: '2 days',
    package: 'Basic'
  }
];

export function PortfolioShowcase() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const autoFlipTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.3,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleFlip = (direction: 'next' | 'prev') => {
    if (isFlipping) return;
    setIsFlipping(true);

    setTimeout(() => {
      setCurrentPage((prev) => {
        if (direction === 'next') {
          return (prev + 1) % websites.length;
        } else {
          return prev === 0 ? websites.length - 1 : prev - 1;
        }
      });
      setIsFlipping(false);
    }, 800);
  };

  const startAutoFlip = () => {
    if (autoFlipTimerRef.current) {
      clearInterval(autoFlipTimerRef.current);
    }

    if (websites.length > 1) {
      autoFlipTimerRef.current = setInterval(() => {
        if (!isHovering) {
          handleFlip('next');
        }
      }, 4000);
    }
  };

  useEffect(() => {
    if (isVisible && websites.length > 1) {
      startAutoFlip();
    }

    return () => {
      if (autoFlipTimerRef.current) {
        clearInterval(autoFlipTimerRef.current);
      }
    };
  }, [isVisible, isHovering]);

  const currentWebsite = websites[currentPage];

  return (
    <section
      ref={sectionRef}
      className="py-20 relative overflow-hidden"
    >
      {/* Beautiful gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-teal-50/30 to-orange-50/40"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(20,184,166,0.08),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(251,146,60,0.06),transparent_50%)]"></div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-teal/20 text-teal px-4 py-2 rounded-full mb-6 border border-teal/30">
            <span className="text-sm font-semibold">Sites we've made</span>
          </div>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-navy mb-4">
            Real Projects, Real Results
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Check out some of the websites we've crafted for our clients
          </p>
        </div>

        <div className="max-w-5xl mx-auto" style={{ perspective: '2500px' }}>
          <div
            className="relative transition-all duration-700 ease-out"
            style={{
              transform: isVisible ? 'scale(1)' : 'scale(0.9)',
              opacity: isVisible ? 1 : 0,
              transformStyle: 'preserve-3d',
            }}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div
              className="relative bg-white rounded-2xl overflow-hidden group"
              style={{
                transform: isFlipping ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                transition: 'transform 0.8s cubic-bezier(0.45, 0.05, 0.55, 0.95)',
                transformStyle: 'preserve-3d',
                boxShadow: '0 30px 60px -12px rgba(0, 0, 0, 0.25), 0 18px 36px -18px rgba(0, 0, 0, 0.3), inset 0 0 0 1px rgba(255, 255, 255, 0.5)',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-teal/5 to-orange/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="relative p-6">
                <div className="aspect-[16/12] bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center rounded-xl overflow-hidden shadow-inner">
                  <iframe
                    src={currentWebsite.url}
                    className="w-full h-full border-0"
                    title={`${currentWebsite.name} Website`}
                    loading="lazy"
                    sandbox="allow-scripts allow-same-origin"
                  ></iframe>
                </div>

                <div className="absolute inset-6 bg-gradient-to-t from-navy/90 via-navy/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end pointer-events-none rounded-xl">
                  <div className="p-8 w-full">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-heading font-bold text-2xl text-white mb-2">
                          {currentWebsite.name}
                        </h3>
                        <p className="text-gray-200">
                          {currentWebsite.description}
                        </p>
                      </div>
                      <a
                        href={currentWebsite.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-teal text-white px-6 py-3 rounded-lg font-semibold hover:bg-teal/90 transition-all hover:scale-105 shadow-lg pointer-events-auto"
                      >
                        Visit Site
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-white to-gray-50 p-6 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-8">
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                        Pages
                      </p>
                      <p className="font-semibold text-navy text-lg">{currentWebsite.pages}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                        Timeline
                      </p>
                      <p className="font-semibold text-navy text-lg">{currentWebsite.timeline}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                        Package
                      </p>
                      <p className="font-semibold text-teal text-lg">{currentWebsite.package}</p>
                    </div>
                  </div>
                  {websites.length > 1 && (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleFlip('prev')}
                        disabled={isFlipping}
                        className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Previous website"
                      >
                        <ChevronLeft className="w-5 h-5 text-navy" />
                      </button>
                      <span className="text-sm text-gray-600 font-medium">
                        {currentPage + 1} / {websites.length}
                      </span>
                      <button
                        onClick={() => handleFlip('next')}
                        disabled={isFlipping}
                        className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Next website"
                      >
                        <ChevronRight className="w-5 h-5 text-navy" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div
              className="absolute -z-10 inset-0 bg-gradient-to-br from-orange/30 to-teal/20 rounded-2xl blur-3xl opacity-60"
              style={{
                transform: 'translateZ(-50px)',
              }}
            ></div>
          </div>
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-700 mb-6 text-lg">
            Want to see your project here? Let's make it happen.
          </p>
          <a
            href="/draw"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange to-coral text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
}
