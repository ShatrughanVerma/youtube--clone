import React, { useState, useRef, useEffect } from "react";
import Avatar from "react-avatar";
import { AiOutlineMenu, AiOutlineBell } from "react-icons/ai";
import { CiSearch } from "react-icons/ci";
import { IoMdMic, IoMdClose } from "react-icons/io";
import { RiVideoAddLine } from "react-icons/ri";
import { IoSettingsOutline } from "react-icons/io5";

import logo from "../../public/logo.png";
import profile from "../../public/profile.jpg";
import { useNavigate, useLocation } from "react-router-dom";

function Navbar({ toggleSidebar }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [showVoiceSearch, setShowVoiceSearch] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const searchInputRef = useRef(null);
  
  const navigate = useNavigate();
  const location = useLocation();

  // Check if mobile screen
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-focus search on certain routes
  useEffect(() => {
    if (location.pathname.includes('/search') && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [location]);

  const searchQueryHandler = (event) => {
    if (
      (event?.key === "Enter" || event === "searchButton") &&
      searchQuery?.trim().length > 0
    ) {
      navigate(`/search/${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setIsSearchFocused(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    searchInputRef.current?.focus();
  };

  const handleVoiceSearch = () => {
    setShowVoiceSearch(true);
    // Simulate voice search functionality
    setTimeout(() => {
      setShowVoiceSearch(false);
      // In real implementation, this would set the search query from voice input
      const voiceText = "YouTube tutorial";
      setSearchQuery(voiceText);
      navigate(`/search/${encodeURIComponent(voiceText)}`);
    }, 2000);
  };

  const handleLogoClick = () => {
    navigate("/");
    setSearchQuery("");
  };

  const handleUploadClick = () => {
    // In real app, this would open upload modal
    console.log("Upload video clicked");
    navigate("/upload");
  };

  return (
    <div className="flex justify-between items-center fixed top-0 w-full bg-white px-4 md:px-6 py-2 z-50 border-b border-gray-200">
      
      {/* Left Section - Menu & Logo */}
      <div className="flex items-center space-x-4 flex-shrink-0">
        <AiOutlineMenu 
          className="text-xl cursor-pointer hover:bg-gray-100 rounded-full p-2 transition-colors" 
          onClick={toggleSidebar}
          size={24}
        />
        <img 
          src={logo} 
          alt="YouTube Home" 
          className="w-20 md:w-28 h-auto cursor-pointer" 
          onClick={handleLogoClick}
        />
      </div>

      {/* Center Section - Search */}
      <div className={`flex items-center justify-center flex-1 max-w-2xl mx-4 ${
        isMobile ? "hidden md:flex" : ""
      }`}>
        <div className={`flex w-full transition-all duration-300 ${
          isSearchFocused ? 'ring-2 ring-blue-500 shadow-md' : ''
        }`}>
          <div className="flex-1 relative">
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search"
              className="w-full px-4 py-2 border border-gray-300 rounded-l-full focus:outline-none focus:border-blue-500 bg-white"
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyUp={(e) => e.key === 'Enter' && searchQueryHandler(e)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              value={searchQuery}
            />
            {searchQuery && (
              <IoMdClose
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer hover:text-gray-700"
                size={20}
                onClick={clearSearch}
              />
            )}
          </div>
          <button
            className="px-4 md:px-6 py-2 border border-gray-300 bg-gray-50 hover:bg-gray-100 rounded-r-full transition-colors border-l-0"
            onClick={() => searchQueryHandler("searchButton")}
            disabled={!searchQuery.trim()}
          >
            <CiSearch size={20} className="text-gray-600" />
          </button>
        </div>
        
        {/* Voice Search Button */}
        <button
          className="ml-2 md:ml-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors relative"
          onClick={handleVoiceSearch}
          title="Voice search"
        >
          <IoMdMic size={20} className="text-gray-600" />
          {showVoiceSearch && (
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-black text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap">
              Listening...
            </div>
          )}
        </button>
      </div>

      {/* Mobile Search Button */}
      {isMobile && (
        <button className="md:hidden p-2 mr-2">
          <CiSearch size={24} />
        </button>
      )}

      {/* Right Section - Icons & Profile */}
      <div className="flex items-center space-x-3 md:space-x-4 flex-shrink-0">
        {/* Upload Button */}
        <button
          className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden md:block"
          onClick={handleUploadClick}
          title="Create"
        >
          <RiVideoAddLine size={22} className="text-gray-700" />
        </button>

        {/* Apps Button - YouTube apps menu */}
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden md:block">
          <IoSettingsOutline size={22} className="text-gray-700" />
        </button>

        {/* Notifications */}
        <div className="relative">
          <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
            <AiOutlineBell size={22} className="text-gray-700" />
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              3
            </span>
          </button>
        </div>

        {/* Profile Avatar */}
        <div className="cursor-pointer hover:opacity-80 transition-opacity">
          <Avatar 
            src={profile} 
            size="32" 
            round={true} 
            name="User" 
            className="border border-gray-300"
          />
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {isMobile && isSearchFocused && (
        <div className="fixed inset-0 bg-white z-50 md:hidden">
          <div className="flex items-center p-4 border-b border-gray-200">
            <button 
              className="p-2 mr-2"
              onClick={() => setIsSearchFocused(false)}
            >
              <IoMdClose size={24} />
            </button>
            <input
              type="text"
              placeholder="Search YouTube"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyUp={(e) => e.key === 'Enter' && searchQueryHandler(e)}
              autoFocus
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;