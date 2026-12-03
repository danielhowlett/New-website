import React, { useState, useRef, useEffect } from 'react';

interface MobileCarouselProps {
  children: React.ReactNode[];
  className?: string;
}

const MobileCarousel: React.FC<MobileCarouselProps> = ({ children, className = '' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const scrollToIndex = (index: number) => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollWidth = container.scrollWidth / children.length;
      container.scrollTo({
        left: scrollWidth * index,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      });
      setCurrentIndex(index);
    }
  };

  const handlePrevious = () => {
    const newIndex = currentIndex > 0 ? currentIndex - 1 : children.length - 1;
    scrollToIndex(newIndex);
  };

  const handleNext = () => {
    const newIndex = currentIndex < children.length - 1 ? currentIndex + 1 : 0;
    scrollToIndex(newIndex);
  };

  if (!isMobile) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className="relative mb-8">
      {/* Scrollable Container */}
      <div
        ref={scrollContainerRef}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {children.map((child, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-full snap-center"
          >
            {child}
          </div>
        ))}
      </div>

      {/* Carousel Navigation */}
      <div className="carousel-nav flex items-center justify-center gap-3 mt-5 sm:mt-4">
        <button
          onClick={handlePrevious}
          className="carousel-arrow prev flex items-center justify-center bg-white/[0.08] hover:bg-white/[0.15] rounded-full px-2.5 py-1.5 border-none cursor-pointer transition-colors text-white text-base"
          aria-label="Previous slide"
        >
          ‹
        </button>

        {/* Dots Indicator */}
        <div className="carousel-dots flex gap-1.5 items-center">
          {children.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollToIndex(index)}
              className={`carousel-dot rounded-full transition-all border-none cursor-pointer ${
                index === currentIndex
                  ? 'active w-[18px] h-1.5 bg-purple-400'
                  : 'w-1.5 h-1.5 bg-white/25'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="carousel-arrow next flex items-center justify-center bg-white/[0.08] hover:bg-white/[0.15] rounded-full px-2.5 py-1.5 border-none cursor-pointer transition-colors text-white text-base"
          aria-label="Next slide"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default MobileCarousel;
