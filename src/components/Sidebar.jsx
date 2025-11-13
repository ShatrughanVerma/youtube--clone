import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { GoHome, GoHomeFill } from "react-icons/go";
import { SiYoutubeshorts } from "react-icons/si";
import { MdOutlineSubscriptions, MdHistory, MdSubscriptions, MdOutlineWatchLater } from "react-icons/md";
import { PiUserSquareThin, PiUserSquareFill } from "react-icons/pi";
import { IoGameControllerOutline } from "react-icons/io5";
import { AiOutlineLike, AiFillLike } from "react-icons/ai";
import { FaChevronRight, FaYoutube, FaRegNewspaper } from "react-icons/fa6";
import { SiYoutubestudio, SiYoutubekids, SiYoutubemusic, SiTrendmicro, SiStylelint, SiYoutubegaming } from "react-icons/si";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { PiFilmSlateLight, PiLightbulbLight } from "react-icons/pi";
import { CgMediaLive } from "react-icons/cg";
import { TfiCup } from "react-icons/tfi";
import { MdPodcasts } from "react-icons/md";
import { BiVideo, BiSolidVideo } from "react-icons/bi";

function Sidebar({ isSidebarOpen }) {
  const [activeItem, setActiveItem] = useState("Home");
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Auto-detect screen size for sidebar collapse
  useEffect(() => {
    const handleResize = () => {
      setIsCollapsed(window.innerWidth < 1024);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update active item based on current route
  useEffect(() => {
    const path = location.pathname;
    if (path === "/") setActiveItem("Home");
    else if (path === "/shorts") setActiveItem("Shorts");
    else if (path === "/subscriptions") setActiveItem("Subscriptions");
    else if (path === "/channel") setActiveItem("Your Channel");
    else if (path === "/history") setActiveItem("History");
    else if (path === "/playlists") setActiveItem("Playlists");
    else if (path === "/your-videos") setActiveItem("Your Videos");
    else if (path === "/watch-later") setActiveItem("Watch later");
    else if (path === "/liked-videos") setActiveItem("Liked videos");
  }, [location]);

  const sidebarItems = [
    { id: 1, name: "Home", icon: <GoHome />, activeIcon: <GoHomeFill />, path: "/" },
    { id: 2, name: "Shorts", icon: <SiYoutubeshorts />, path: "/shorts" },
    { id: 3, name: "Subscriptions", icon: <MdOutlineSubscriptions />, activeIcon: <MdSubscriptions />, path: "/subscriptions" },
  ];

  const sidebarItems2 = [
    { id: 1, name: "Your Channel", icon: <PiUserSquareThin />, activeIcon: <PiUserSquareFill />, path: "/channel" },
    { id: 2, name: "History", icon: <MdHistory />, path: "/history" },
    { id: 3, name: "Playlists", icon: <MdOutlineSubscriptions />, path: "/playlists" },
    { id: 4, name: "Your Videos", icon: <BiVideo />, activeIcon: <BiSolidVideo />, path: "/your-videos" },
    { id: 5, name: "Watch later", icon: <MdOutlineWatchLater />, path: "/watch-later" },
    { id: 6, name: "Liked videos", icon: <AiOutlineLike />, activeIcon: <AiFillLike />, path: "/liked-videos" },
  ];

  const sidebarItems3 = [
    { id: 1, name: "Trending", icon: <SiTrendmicro />, path: "/trending" },
    { id: 2, name: "Shopping", icon: <HiOutlineShoppingBag />, path: "/shopping" },
    { id: 3, name: "Music", icon: <SiYoutubemusic />, path: "/music" },
    { id: 4, name: "Films", icon: <PiFilmSlateLight />, path: "/films" },
    { id: 5, name: "Live", icon: <CgMediaLive />, path: "/live" },
    { id: 6, name: "Gaming", icon: <SiYoutubegaming />, path: "/gaming" },
    { id: 7, name: "News", icon: <FaRegNewspaper />, path: "/news" },
    { id: 8, name: "Sport", icon: <TfiCup />, path: "/sport" },
    { id: 9, name: "Courses", icon: <SiStylelint />, path: "/courses" },
    { id: 10, name: "Fashion & beauty", icon: <PiLightbulbLight />, path: "/fashion-beauty" },
    { id: 11, name: "Podcasts", icon: <MdPodcasts />, path: "/podcasts" },
  ];

  const sidebarItems4 = [
    { id: 1, name: "Youtube Premium", icon: <FaYoutube className="text-red-500" />, path: "/premium" },
    { id: 2, name: "Youtube Studio", icon: <SiYoutubestudio className="text-red-500" />, path: "/studio" },
    { id: 3, name: "Youtube Music", icon: <SiYoutubemusic className="text-red-500" />, path: "/music-app" },
    { id: 4, name: "Youtube Kids", icon: <SiYoutubekids className="text-red-500" />, path: "/kids" },
  ];

  const handleItemClick = (item) => {
    setActiveItem(item.name);
    if (item.path) {
      navigate(item.path);
    }
  };

  const SidebarItem = ({ item, showText = true }) => {
    const isActive = activeItem === item.name;
    const currentIcon = isActive && item.activeIcon ? item.activeIcon : item.icon;

    return (
      <div
        key={item.id}
        className={`flex items-center ${
          showText ? "px-3 py-2 space-x-6" : "flex-col p-3 space-y-1"
        } hover:bg-gray-200 duration-300 rounded-xl cursor-pointer group ${
          isActive ? "bg-gray-100 font-semibold" : ""
        }`}
        onClick={() => handleItemClick(item)}
      >
        <div className={`text-xl ${isActive ? "text-black" : "text-gray-700"} ${
          showText ? "" : "text-2xl"
        }`}>
          {currentIcon}
        </div>
        {showText && (
          <span className={`text-sm ${isActive ? "text-black" : "text-gray-700"} truncate`}>
            {item.name}
          </span>
        )}
        {!showText && (
          <span className="text-xs text-gray-700 truncate max-w-[64px] text-center">
            {item.name}
          </span>
        )}
      </div>
    );
  };

  const SectionHeader = ({ title, showText }) => {
    if (!showText) return null;
    
    return (
      <div className="flex items-center space-x-2 px-3 py-2">
        <h1 className="font-semibold text-gray-800">{title}</h1>
        <FaChevronRight className="text-gray-500 text-xs" />
      </div>
    );
  };

  const SectionDivider = ({ showText }) => {
    if (!showText) return <div className="py-2"></div>;
    return <hr className="my-4 border-gray-300" />;
  };

  // Collapsed sidebar view
  if (isCollapsed || !isSidebarOpen) {
    return (
      <div className="w-20 bg-white h-[calc(100vh-4rem)] overflow-y-auto fixed left-0 top-16 z-40 border-r border-gray-200">
        <div className="py-4">
          {/* Main Items */}
          {sidebarItems.map((item) => (
            <SidebarItem key={item.id} item={item} showText={false} />
          ))}
          
          <SectionDivider showText={false} />

          {/* You Section */}
          {sidebarItems2.slice(0, 3).map((item) => (
            <SidebarItem key={item.id} item={item} showText={false} />
          ))}
        </div>
      </div>
    );
  }

  // Full sidebar view
  return (
    <div className="w-64 bg-white h-[calc(100vh-4rem)] overflow-y-auto fixed left-0 top-16 z-40 border-r border-gray-200 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
      <div className="py-4">
        {/* Home Section */}
        <div className="space-y-1">
          {sidebarItems.map((item) => (
            <SidebarItem key={item.id} item={item} showText={true} />
          ))}
        </div>

        <SectionDivider showText={true} />

        {/* You Section */}
        <div className="mt-2 space-y-1">
          <SectionHeader title="You" showText={true} />
          {sidebarItems2.map((item) => (
            <SidebarItem key={item.id} item={item} showText={true} />
          ))}
        </div>

        <SectionDivider showText={true} />

        {/* Explore Section */}
        <div className="mt-2 space-y-1">
          <SectionHeader title="Explore" showText={true} />
          {sidebarItems3.map((item) => (
            <SidebarItem key={item.id} item={item} showText={true} />
          ))}
        </div>

        <SectionDivider showText={true} />

        {/* More from YouTube */}
        <div className="mt-2 space-y-1">
          <SectionHeader title="More from YouTube" showText={true} />
          {sidebarItems4.map((item) => (
            <SidebarItem key={item.id} item={item} showText={true} />
          ))}
        </div>

        <SectionDivider showText={true} />

        {/* Footer Links */}
        <div className="px-4 py-2">
          <div className="text-xs text-gray-600 space-y-1">
            <div className="flex flex-wrap gap-2">
              <span className="cursor-pointer hover:text-gray-800">About</span>
              <span className="cursor-pointer hover:text-gray-800">Press</span>
              <span className="cursor-pointer hover:text-gray-800">Copyright</span>
              <span className="cursor-pointer hover:text-gray-800">Contact us</span>
              <span className="cursor-pointer hover:text-gray-800">Creators</span>
              <span className="cursor-pointer hover:text-gray-800">Advertise</span>
              <span className="cursor-pointer hover:text-gray-800">Developers</span>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="cursor-pointer hover:text-gray-800">Terms</span>
              <span className="cursor-pointer hover:text-gray-800">Privacy</span>
              <span className="cursor-pointer hover:text-gray-800">Policy & Safety</span>
              <span className="cursor-pointer hover:text-gray-800">How YouTube works</span>
              <span className="cursor-pointer hover:text-gray-800">Test new features</span>
            </div>
            <p className="text-gray-500 mt-4">© 2024 Learn Coding</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;