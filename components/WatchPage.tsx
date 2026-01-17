import React, { useEffect, useState } from 'react';
import { ThumbsUp, ThumbsDown, Share2, PlusSquare, MoreHorizontal, CheckCircle2, Sparkles, Download } from 'lucide-react';
import { Video, Comment } from '../types';
import VideoCard from './VideoCard';
import VideoPlayer from './VideoPlayer';
import { getVideoDetails } from '../services/geminiService';

interface WatchPageProps {
  video: Video;
  onVideoClick: (video: Video) => void;
  onChannelClick: (channelName: string, channelAvatar: string) => void;
  onDownload: (video: Video) => void;
}

const WatchPage: React.FC<WatchPageProps> = ({ video, onVideoClick, onChannelClick, onDownload }) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [relatedVideos, setRelatedVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Interaction States
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [likeCount, setLikeCount] = useState(video.likes);
  const [viewCount, setViewCount] = useState(video.views);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      window.scrollTo(0, 0);
      
      const { comments: aiComments, relatedVideos: aiRelated } = await getVideoDetails(video.title);
      setComments(aiComments);
      setRelatedVideos(aiRelated);
      setLoading(false);
    };

    setIsLiked(false);
    setIsDisliked(false);
    setIsSubscribed(false);
    setLikeCount(video.likes);
    setViewCount(video.views);

    fetchDetails();
  }, [video]);

  const handleViewCount = () => {
    // View Count Logic
  };

  const handleLike = () => {
    if (isLiked) {
       setIsLiked(false);
    } else {
       setIsLiked(true);
       setIsDisliked(false);
    }
  };

  const handleDislike = () => {
    setIsDisliked(!isDisliked);
    if (isLiked) setIsLiked(false);
  };

  const handleSubscribe = () => {
    setIsSubscribed(!isSubscribed);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 px-0 md:px-4 py-0 md:py-6 max-w-[1800px] mx-auto">
      {/* Primary Column (Player + Info) */}
      <div className="flex-1 min-w-0">
        
        {/* Sticky Container for Video */}
        {/* This div stays at top: 14 (navbar height) when scrolling */}
        <div className="w-full bg-black md:rounded-xl overflow-hidden shadow-2xl mb-4 sticky top-14 z-50">
           <VideoPlayer 
             src={video.videoUrl} 
             thumbnail={video.thumbnail} 
             onViewCount={handleViewCount}
           />
        </div>

        <div className="px-4 md:px-0 relative z-0 bg-[#0f0f0f]">
          {/* Video Title */}
          <h1 className="text-lg md:text-2xl font-bold text-white mb-2 line-clamp-2">{video.title}</h1>

          {/* Metadata Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
             
             <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                <div className="flex items-center gap-3">
                    <img 
                      src={video.channelAvatar} 
                      className="w-10 h-10 rounded-full cursor-pointer hover:scale-105 transition-transform" 
                      alt="" 
                      onClick={() => onChannelClick(video.channelName, video.channelAvatar)}
                    />
                    <div 
                      className="cursor-pointer"
                      onClick={() => onChannelClick(video.channelName, video.channelAvatar)}
                    >
                       <h3 className="text-white font-bold flex items-center gap-1 text-sm md:text-base">
                         {video.channelName}
                         <CheckCircle2 size={14} className="text-gray-400" />
                       </h3>
                       <span className="text-gray-400 text-xs">1.2M subscribers</span>
                    </div>
                </div>
                
                <button 
                  onClick={handleSubscribe}
                  className={`px-4 py-2 rounded-full font-medium text-sm transition-colors ${
                    isSubscribed 
                      ? 'bg-[#272727] text-white hover:bg-[#3f3f3f]' 
                      : 'bg-white text-black hover:bg-gray-200'
                  }`}
                >
                  {isSubscribed ? 'Subscribed' : 'Subscribe'}
                </button>
             </div>

             <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto custom-scrollbar no-scrollbar">
                <div className="flex items-center bg-[#272727] rounded-full h-9 shrink-0">
                  <button 
                    onClick={handleLike}
                    className={`flex items-center gap-2 px-4 h-full hover:bg-[#3f3f3f] rounded-l-full border-r border-[#3f3f3f] text-sm font-medium ${isLiked ? 'text-blue-400' : ''}`}
                  >
                    <ThumbsUp size={18} className={isLiked ? "fill-current" : ""} /> {likeCount}
                  </button>
                  <button 
                    onClick={handleDislike}
                    className={`px-3 h-full hover:bg-[#3f3f3f] rounded-r-full ${isDisliked ? 'text-white' : ''}`}
                  >
                    <ThumbsDown size={18} className={isDisliked ? "fill-current" : ""} />
                  </button>
                </div>
                <button 
                  className="flex items-center gap-2 bg-[#272727] hover:bg-[#3f3f3f] px-4 py-2 rounded-full text-sm font-medium h-9 whitespace-nowrap shrink-0"
                >
                  <Share2 size={18} /> Share
                </button>
                <button 
                  onClick={() => onDownload(video)}
                  className="flex items-center gap-2 bg-[#272727] hover:bg-[#3f3f3f] px-4 py-2 rounded-full text-sm font-medium h-9 whitespace-nowrap shrink-0"
                >
                  <Download size={18} /> Download
                </button>
             </div>
          </div>

          {/* Description Box */}
          <div className="bg-[#272727] rounded-xl p-3 text-sm text-white mb-6 hover:bg-[#3f3f3f] cursor-pointer transition-colors">
             <div className="font-bold mb-1">{viewCount} views • {video.postedAt}</div>
             <p className="line-clamp-3">
               This is a realistic video description for "{video.title}". It contains tags, links, and information about the video content. 
               All data here would be pulled from the Firebase Firestore backend in a production environment.
               <br /><br />
               Follow us on social media... <span className="font-bold text-white cursor-pointer">more</span>
             </p>
          </div>

          {/* Comments Section */}
          <div className="hidden md:block">
             <div className="flex items-center gap-8 mb-6">
                <h2 className="text-xl font-bold">Comments</h2>
             </div>
             
             {/* Add Comment Input */}
             <div className="flex gap-4 mb-8">
                <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center font-bold text-sm shrink-0">U</div>
                <div className="flex-1">
                   <input type="text" placeholder="Add a comment..." className="w-full bg-transparent border-b border-[#3f3f3f] focus:border-white outline-none pb-1 text-sm text-white transition-colors" />
                </div>
             </div>

             {loading ? (
               <div className="space-y-4">
                  <div className="flex items-center gap-2 text-gray-400 mb-4">
                     <Sparkles size={16} className="animate-spin text-purple-400" />
                     <span className="text-sm">AI is generating comments...</span>
                  </div>
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex gap-4 animate-pulse">
                       <div className="w-10 h-10 bg-[#272727] rounded-full"></div>
                       <div className="flex-1 space-y-2">
                          <div className="w-32 h-4 bg-[#272727] rounded"></div>
                          <div className="w-full h-4 bg-[#272727] rounded"></div>
                       </div>
                    </div>
                  ))}
               </div>
             ) : (
               <div className="space-y-6">
                  {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-4 group">
                       <img src={comment.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                       <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                             <span className="font-semibold text-sm">{comment.user}</span>
                             <span className="text-xs text-gray-400">{comment.time}</span>
                          </div>
                          <p className="text-sm text-gray-200 mb-2">{comment.text}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-400">
                             <button className="flex items-center gap-1 hover:text-white"><ThumbsUp size={14} /> {comment.likes}</button>
                             <button className="hover:text-white"><ThumbsDown size={14} /></button>
                             <button className="font-semibold hover:text-white">Reply</button>
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
             )}
          </div>
        </div>
      </div>

      {/* Secondary Column (Recommendations) */}
      <div className="w-full lg:w-[400px] flex-shrink-0 px-4 lg:px-0">
         <div className="flex gap-2 mb-4 overflow-x-auto custom-scrollbar pb-1">
            {['All', 'From ' + video.channelName, 'Related', 'Recently uploaded'].map((t, i) => (
               <button key={i} className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium ${i===0 ? 'bg-white text-black' : 'bg-[#272727] hover:bg-[#3f3f3f] text-white'}`}>
                 {t}
               </button>
            ))}
         </div>

         <div className="flex flex-col gap-2">
            {loading ? (
               Array.from({length: 6}).map((_, i) => (
                 <div key={i} className="flex gap-2 animate-pulse">
                    <div className="w-40 aspect-video bg-[#272727] rounded-lg"></div>
                    <div className="flex-1 py-1">
                       <div className="w-full h-4 bg-[#272727] rounded mb-2"></div>
                       <div className="w-2/3 h-3 bg-[#272727] rounded"></div>
                    </div>
                 </div>
               ))
            ) : (
               relatedVideos.map(vid => (
                  <VideoCard 
                    key={vid.id} 
                    video={vid} 
                    layout="horizontal" 
                    onClick={() => onVideoClick(vid)}
                    onChannelClick={(e) => {
                      e.stopPropagation();
                      onChannelClick(vid.channelName, vid.channelAvatar);
                    }}
                  />
               ))
            )}
         </div>
      </div>
    </div>
  );
};

export default WatchPage;