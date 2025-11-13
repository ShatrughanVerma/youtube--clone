import { abbreviateNumber } from "js-abbreviation-number";
import React from "react";
import { BsFillCheckCircleFill } from "react-icons/bs";
import Time from "../loader/Time";
import { Link } from "react-router-dom";

function SearchCard({ video }) {
  console.log(video);

  // Format description snippet to remove HTML tags
  const formatDescription = (description) => {
    if (!description) return "";
    return description.replace(/<[^>]*>/g, '');
  };

  return (
    <Link to={`/video/${video?.videoId}`}>
      <div className="flex flex-col md:flex-row mb-6 hover:bg-gray-50 rounded-xl transition-all duration-200 cursor-pointer p-2 md:p-3">
        {/* Thumbnail Section */}
        <div className="relative flex-shrink-0 w-full md:w-96 h-48 md:h-36 rounded-xl overflow-hidden">
          <img
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
            src={video?.thumbnails[0]?.url}
            alt={video?.title}
          />
          {video?.lengthSeconds && (
            <div className="absolute bottom-2 right-2">
              <Time time={video?.lengthSeconds} />
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="flex flex-col flex-1 md:ml-4 mt-3 md:mt-0 min-w-0">
          {/* Title */}
          <h3 className="text-lg font-normal text-gray-900 line-clamp-2 leading-6 mb-1">
            {video?.title}
          </h3>

          {/* Stats - Mobile View */}
          <div className="flex items-center text-sm text-gray-600 mb-2 md:hidden">
            <span>{abbreviateNumber(video?.stats?.views, 2)} views</span>
            <span className="mx-1">•</span>
            <span>{video?.publishedTimeText}</span>
          </div>

          {/* Channel Info - Mobile */}
          <div className="flex items-center mb-2 md:hidden">
            <div className="flex items-center">
              <img
                className="h-6 w-6 rounded-full object-cover mr-2"
                src={video?.author?.avatar[0]?.url}
                alt={video?.author?.title}
              />
              <span className="text-sm text-gray-700">
                {video?.author?.title}
              </span>
              {video?.author?.badges[0]?.type === "VERIFIED_CHANNEL" && (
                <BsFillCheckCircleFill className="text-gray-500 text-xs ml-1" />
              )}
            </div>
          </div>

          {/* Description - Desktop */}
          {video?.descriptionSnippet && (
            <p className="text-sm text-gray-600 line-clamp-1 mb-2 hidden md:block">
              {formatDescription(video?.descriptionSnippet)}
            </p>
          )}

          {/* Channel Info & Stats - Desktop */}
          <div className="hidden md:flex items-center text-sm text-gray-600 mb-1">
            <div className="flex items-center mr-3">
              <span className="text-gray-800 hover:text-black cursor-pointer">
                {video?.author?.title}
              </span>
              {video?.author?.badges[0]?.type === "VERIFIED_CHANNEL" && (
                <BsFillCheckCircleFill className="text-gray-500 text-xs ml-1" />
              )}
            </div>
            
            <span>{abbreviateNumber(video?.stats?.views, 2)} views</span>
            <span className="mx-1">•</span>
            <span>{video?.publishedTimeText}</span>
          </div>

          {/* Description - Mobile */}
          {video?.descriptionSnippet && (
            <p className="text-xs text-gray-500 line-clamp-1 md:hidden">
              {formatDescription(video?.descriptionSnippet)}
            </p>
          )}

          {/* Live Badge */}
          {(video?.isLive || video?.badges?.some(badge => badge.text === "LIVE")) && (
            <div className="flex items-center mt-1">
              <span className="px-2 py-0.5 bg-red-600 text-white text-xs rounded-sm font-medium mr-2">
                LIVE
              </span>
              <span className="text-xs text-gray-500">Now</span>
            </div>
          )}

          {/* New Badge for recent videos */}
          {video?.publishedTimeText?.includes("hour") || video?.publishedTimeText?.includes("minute") ? (
            <span className="text-xs text-blue-600 font-medium mt-1 hidden md:inline-block">
              New
            </span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}

export default SearchCard;