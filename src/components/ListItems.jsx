import React, { useState, useRef, useEffect } from "react";

function ListItems({ activeCategory, onCategoryChange }) {
  const categories = [
    "All",
    "Music",
    "Gaming",
    "Live",
    "Cricket",
    "Cooking",
    "News",
    "Comedy",
    "Recently uploaded",
    "Watched",
    "New to you"
  ];

  const [activeItem, setActiveItem] = useState(activeCategory || "All");
  const scrollContainerRef = useRef(null);
  const [showLeftShadow, setShowLeftShadow] = useState(false);
  const [showRightShadow, setShowRightShadow] = useState(true);

  // Handle category click
  const handleCategoryClick = (category) => {
    setActiveItem(category);
    if (onCategoryChange) {
      onCategoryChange(category);
    }
  };

  // Set initial active category from props
  useEffect(() => {
    if (activeCategory) {
      setActiveItem(activeCategory);
    }
  }, [activeCategory]);

  // Check scroll position for shadows
  const checkScrollPosition = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftShadow(scrollLeft > 0);
      setShowRightShadow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  // Scroll to active category on mount
  useEffect(() => {
    checkScrollPosition();
    const timeoutId = setTimeout(() => {
      if (scrollContainerRef.current && activeItem !== "All") {
        const activeElement = scrollContainerRef.current.querySelector('.bg-black');
        if (activeElement) {
          activeElement.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
          });
        }
      }
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [activeItem]);

  // Add scroll event listener
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', checkScrollPosition);
      window.addEventListener('resize', checkScrollPosition);
      
      return () => {
        scrollContainer.removeEventListener('scroll', checkScrollPosition);
        window.removeEventListener('resize', checkScrollPosition);
      };
    }
  }, []);

  // Scroll buttons functionality
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative bg-white pt-2 px-4">
      {/* Left Shadow */}
      {showLeftShadow && (
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
      )}
      
      {/* Right Shadow */}
      {showRightShadow && (
        <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
      )}

      {/* Scroll Left Button */}
      {showLeftShadow && (
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 z-20 bg-white hover:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center shadow-sm border border-gray-200 ml-2"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {/* Scroll Right Button */}
      {showRightShadow && (
        <button
          onClick={scrollRight}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 z-20 bg-white hover:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center shadow-sm border border-gray-200 mr-2"
        >
          <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      {/* Categories Container */}
      <div 
        ref={scrollContainerRef}
        className="flex space-x-3 flex-nowrap items-center overflow-x-auto hide-scroll-bar py-2"
        onScroll={checkScrollPosition}
      >
        {categories.map((category) => {
          const isActive = activeItem === category;
          return (
            <button
              key={category}
              className={`flex-none rounded-full px-3 py-1.5 text-sm font-medium cursor-pointer transition-all duration-200 whitespace-nowrap border ${
                isActive
                  ? "bg-black text-white border-black hover:bg-gray-800"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-800 border-gray-200"
              }`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default ListItems;