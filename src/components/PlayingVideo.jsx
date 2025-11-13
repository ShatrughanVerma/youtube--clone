import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchData } from "../utils/rapidapi";
import ReactPlayer from "react-player";
import { AiOutlineLike, AiFillLike, AiOutlineDislike, AiFillDislike } from "react-icons/ai";
import { RiShareForwardLine } from "react-icons/ri";
import { BsThreeDots } from "react-icons/bs";
import { abbreviateNumber } from "js-abbreviation-number";
import SuggestedVideo from "./SuggestedVideo";
import { BsFillCheckCircleFill } from "react-icons/bs";

function PlayingVideo() {
  const [video, setVideo] = useState();
  const [relatedVideo, setRelatedVideo] = useState();
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    fetchVideoDetails();
    fetchRelatedVideo();
  }, [id]);

  const fetchVideoDetails = () => {
    fetchData(`video/details/?id=${id}`).then((res) => {
      console.log(res);
      setVideo(res);
    });
  };

  const fetchRelatedVideo = () => {
    fetchData(`video/related-contents/?id=${id}`).then((res) => {
      console.log(res);
      setRelatedVideo(res);
    });
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setIsDisliked(false);
  };

  const handleDislike = () => {
    setIsDisliked(!isDisliked);
    setIsLiked(false);
  };

  const toggleDescription = () => {
    setShowFullDescription(!showFullDescription);
  };

  return (
    <div className="flex justify-center flex-row h-[calc(100%-56px)] mt-16 bg-white">
      <div className="w-full max-w-[1680px] flex flex-col lg:flex-row px-4">
        {/* Main Video Section */}
        <div className="flex flex-col lg:w-[calc(100%-400px)] xl:w-[calc(100%-440px)] py-3 lg:py-6">
          {/* Video Player */}
          <div className="h-[200px] md:h-[400px] lg:h-[500px] xl:h-[600px] rounded-xl overflow-hidden bg-black">
            <ReactPlayer
              url={`https://www.youtube.com/watch?v=${id}`}
              height="100%"
              width="100%"
              controls
              style={{ backgroundColor: "#000000" }}
              playing={true}
              config={{
                youtube: {
                  playerVars: { 
                    showinfo: 1,
                    modestbranding: 1,
                    rel: 0
                  }
                }
              }}
            />
          </div>

          {/* Video Title */}
          <div className="text-lg md:text-xl font-semibold mt-4 text-gray-900">
            {video?.title}
          </div>

          {/* Video Stats and Actions */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-4 pb-4 border-b border-gray-200">
            {/* Channel Info and Subscribe */}
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <div className="flex items-center space-x-3">
                <img
                  className="h-10 w-10 rounded-full object-cover"
                  src={video?.author?.avatar[0]?.url}
                  alt={video?.author?.title}
                />
                <div className="flex flex-col">
                  <div className="text-sm font-semibold flex items-center">
                    {video?.author?.title}
                    {video?.author?.badges[0]?.type === "VERIFIED_CHANNEL" && (
                      <BsFillCheckCircleFill className="text-gray-500 text-xs ml-1" />
                    )}
                  </div>
                  <div className="text-xs text-gray-600">
                    {video?.author?.stats?.subscribersText}
                  </div>
                </div>
              </div>
              <button className="bg-black text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
                Subscribe
              </button>
            </div>

            {/* Like/Dislike/Share Actions */}
            <div className="flex items-center space-x-2 bg-gray-100 rounded-full p-1">
              {/* Like Button */}
              <button 
                className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isLiked ? 'bg-gray-200 text-black' : 'hover:bg-gray-200 text-gray-700'
                }`}
                onClick={handleLike}
              >
                {isLiked ? <AiFillLike className="text-lg" /> : <AiOutlineLike className="text-lg" />}
                <span>{abbreviateNumber(video?.stats?.likes, 2)}</span>
              </button>

              {/* Dislike Button */}
              <button 
                className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  isDisliked ? 'bg-gray-200 text-black' : 'hover:bg-gray-200 text-gray-700'
                }`}
                onClick={handleDislike}
              >
                {isDisliked ? <AiFillDislike className="text-lg" /> : <AiOutlineDislike className="text-lg" />}
              </button>

              {/* Separator */}
              <div className="h-6 w-px bg-gray-300"></div>

              {/* Share Button */}
              <button className="flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200 text-gray-700 transition-colors">
                <RiShareForwardLine className="text-lg" />
                <span>Share</span>
              </button>

              {/* More Options */}
              <button className="flex items-center px-3 py-2 rounded-full text-sm font-medium hover:bg-gray-200 text-gray-700 transition-colors">
                <BsThreeDots className="text-lg" />
              </button>
            </div>
          </div>

          {/* Video Description */}
          <div className="mt-4 bg-gray-50 rounded-xl p-4">
            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
              <span>{abbreviateNumber(video?.stats?.views, 2)} views</span>
              <span>{video?.publishedDate}</span>
            </div>
            <div className={`text-sm text-gray-800 ${showFullDescription ? '' : 'line-clamp-3'}`}>
              {video?.description}
            </div>
            {video?.description && video.description.length > 200 && (
              <button 
                className="text-sm font-medium text-gray-600 mt-2 hover:text-gray-800"
                onClick={toggleDescription}
              >
                {showFullDescription ? 'Show less' : 'Show more'}
              </button>
            )}
          </div>

          {/* Comments Count */}
          <div className="mt-6">
            <div className="text-xl font-semibold text-gray-900">
              {abbreviateNumber(video?.stats?.comments, 2)} Comments
            </div>
            {/* Comments section would go here */}
            <div className="mt-4 text-center text-gray-500 text-sm">
              Comments feature coming soon...
            </div>
          </div>
        </div>

        {/* Suggested Videos Sidebar */}
        <div className="flex flex-col py-6 lg:w-[400px] xl:w-[440px] lg:pl-6 lg:border-l border-gray-200">
          <div className="text-lg font-semibold mb-4 text-gray-900">Suggested Videos</div>
          <div className="space-y-4 max-h-[calc(100vh-8rem)] overflow-y-auto">
            {relatedVideo?.contents?.map((item, index) => {
              if (item?.type !== "video") return false;
              return <SuggestedVideo key={index} video={item?.video} />;
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlayingVideo;