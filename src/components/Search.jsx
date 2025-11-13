import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchData } from "../utils/rapidapi";
import Sidebar from "./Sidebar.jsx";
import SearchCard from "./SearchCard.jsx";

function Search() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { searchQuery } = useParams();

  useEffect(() => {
    fetchSearchResults();
  }, [searchQuery]);

  const fetchSearchResults = async () => {
    try {
      setLoading(true);
      setError(null);
      const { contents } = await fetchData(`search/?q=${searchQuery}`);
      console.log(contents);
      setResults(contents || []);
    } catch (err) {
      setError("Failed to fetch search results");
      console.error("Search error:", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const filteredVideos = results?.filter(item => item?.type === "video") || [];

  return (
    <div className="min-h-screen bg-white">
      <div className="flex pt-16">
        {/* Sidebar */}
        <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
        
        {/* Main Content */}
        <div 
          className={`grow h-[calc(100vh-4rem)] overflow-y-auto transition-all duration-300 ${
            isSidebarOpen ? 'ml-64' : 'ml-20'
          }`}
        >
          {/* Search Header */}
          <div className="border-b border-gray-200 bg-white px-6 py-4 sticky top-0 z-10">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-normal text-gray-900">
                  Search results for: 
                  <span className="font-medium ml-1">"{decodeURIComponent(searchQuery)}"</span>
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  {loading ? "Searching..." : `${filteredVideos.length} videos found`}
                </p>
              </div>
              
              {/* Filters Button (YouTube-like) */}
              {!loading && filteredVideos.length > 0 && (
                <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm font-medium">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
                  </svg>
                  <span>Filters</span>
                </button>
              )}
            </div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex justify-center items-center py-16">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-12 h-12 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
                <p className="text-gray-600">Searching for "{decodeURIComponent(searchQuery)}"...</p>
              </div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
              <div className="text-6xl text-gray-300 mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Search failed</h3>
              <p className="text-gray-500 mb-6 max-w-md">{error}</p>
              <button 
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-colors duration-200"
                onClick={fetchSearchResults}
              >
                Try Again
              </button>
            </div>
          )}

          {/* No Results State */}
          {!loading && !error && filteredVideos.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
              <div className="text-6xl text-gray-300 mb-4">🎬</div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No results found</h3>
              <p className="text-gray-500 max-w-md">
                Try different keywords or check the spelling
              </p>
              <div className="mt-6 text-sm text-gray-400">
                <p>Suggestions:</p>
                <ul className="mt-2 space-y-1">
                  <li>• Try more general keywords</li>
                  <li>• Check your spelling</li>
                  <li>• Use fewer keywords</li>
                </ul>
              </div>
            </div>
          )}

          {/* Search Results */}
          {!loading && filteredVideos.length > 0 && (
            <div className="px-6 py-4">
              <div className="grid grid-cols-1 gap-4 max-w-4xl mx-auto">
                {filteredVideos.map((item, index) => (
                  <SearchCard key={item?.video?.videoId || index} video={item?.video} />
                ))}
              </div>
              
              {/* Load More Button */}
              <div className="flex justify-center mt-8 mb-4">
                <button 
                  className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 font-medium transition-colors text-sm"
                  onClick={() => console.log("Load more functionality here")}
                >
                  Load More
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Search;