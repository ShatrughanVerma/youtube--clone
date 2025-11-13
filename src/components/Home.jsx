import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar.jsx";
import Video from "./Video";
import { useAuth } from "../context/AuthProvider.jsx";
import ListItems from "./ListItems.jsx";

function Home() {
  const { data, loading } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [filteredVideos, setFilteredVideos] = useState([]);

  console.log(data);

  // Filter videos when data changes
  useEffect(() => {
    if (data && data.length > 0) {
      const videos = data
        .filter((item) => {
          if (item.type !== "video") return false;
          return true;
        })
        .map((item) => item?.video);
      setFilteredVideos(videos);
    }
  }, [data]);

  // Handle sidebar toggle
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex mt-20">
      {/* Sidebar with toggle functionality */}
      <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      
      {/* Main content area with dynamic margin */}
      <div 
        className={`h-[calc(100vh-6.625rem)] overflow-y-scroll overflow-x-hidden transition-all duration-300 ${
          isSidebarOpen ? 'ml-64' : 'ml-20'
        }`}
      >
        {/* ListItems component */}
        <ListItems />
        
        {/* Videos grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-5">
          {!loading ? (
            filteredVideos.length > 0 ? (
              filteredVideos.map((video, index) => (
                <Video key={video?.id || index} video={video} />
              ))
            ) : (
              // Empty state when no videos
              <div className="col-span-full text-center py-10">
                <p className="text-gray-500 text-lg">No videos found</p>
              </div>
            )
          ) : (
            // Loading state
            <div className="col-span-full text-center py-10">
              <p className="text-gray-500 text-lg">Loading videos...</p>
            </div>
          )}
        </div>

        {/* Load more section (optional) */}
        {!loading && filteredVideos.length > 0 && (
          <div className="flex justify-center py-4">
            <button 
              className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 font-medium transition-colors"
              onClick={() => console.log("Load more videos")}
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;