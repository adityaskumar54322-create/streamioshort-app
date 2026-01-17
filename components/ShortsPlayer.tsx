import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, MoreVertical, Music2, UserPlus } from 'lucide-react';
import { Video } from '../types';

interface ShortsPlayerProps {
  shorts: Video[];
  initialIndex?: number;
  onChannelClick: (channelName: string, channelAvatar: string) => void;
}

const ShortsPlayer: React.FC<ShortsPlayerProps> = ({ shorts, initialIndex = 0, onChannelClick }) => {
  const [liked, setLiked] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) => {
    const newLiked = new Set(liked);
    if (newLiked.has(id)) newLiked.delete(id);
    else newLiked.add(id);
    setLiked(newLiked);
  };

  return (
    <div className="fixed inset-0 bg-black z-40 overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar">
      {shorts.filter(v => v.type === 'short').map((video) => (
        <div key={video.id} className="w-full h-[100dvh] snap-center relative bg-[#1a1a1a]">
          {/* Video Placeholder */}
          <img src={video.thumbnail} className="w-full h-full object-cover opacity-80" alt={video.title} />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80"></div>

          {/* Right Action Bar */}
          <div className="absolute right-4 bottom-24 flex flex-col items-center gap-6">
            <button onClick={() => toggleLike(video.id)} className="flex flex-col items-center gap-1">
              <div className={`p-3 rounded-full bg-white/10 backdrop-blur-sm ${liked.has(video.id) ? 'text-red-500' : 'text-white'}`}>
                <Heart size={28} className={liked.has(video.id) ? 'fill-current' : ''} />
              </div>
              <span className="text-white text-xs font-medium">{video.likes}</span>
            </button>

            <button className="flex flex-col items-center gap-1">
              <div className="p-3 rounded-full bg-white/10 backdrop-blur-sm text-white">
                <MessageCircle size={28} />
              </div>
              <span className="text-white text-xs font-medium">1.2K</span>
            </button>

            <button className="flex flex-col items-center gap-1">
              <div className="p-3 rounded-full bg-white/10 backdrop-blur-sm text-white">
                <Share2 size={28} />
              </div>
              <span className="text-white text-xs font-medium">Share</span>
            </button>

            <button className="p-3 rounded-full bg-white/10 backdrop-blur-sm text-white">
              <MoreVertical size={28} />
            </button>
            
            <div 
              onClick={() => onChannelClick(video.channelName, video.channelAvatar)}
              className="w-10 h-10 rounded-full border-2 border-white/30 overflow-hidden animate-[spin_4s_linear_infinite] cursor-pointer"
            >
                 <img src={video.channelAvatar} className="w-full h-full object-cover" alt="" />
            </div>
          </div>

          {/* Bottom Info */}
          <div className="absolute left-4 bottom-24 right-20 text-white">
            <div className="flex items-center gap-2 mb-3">
              <div 
                className="w-10 h-10 rounded-full bg-gray-700 border border-white cursor-pointer"
                onClick={() => onChannelClick(video.channelName, video.channelAvatar)}
              >
                 <img src={video.channelAvatar} className="w-full h-full object-cover rounded-full" alt="" />
              </div>
              <span 
                className="font-bold text-base shadow-black drop-shadow-md cursor-pointer"
                onClick={() => onChannelClick(video.channelName, video.channelAvatar)}
              >
                @{video.channelName.replace(' ', '')}
              </span>
              <button className="px-3 py-1 bg-[#6366f1] rounded-full text-xs font-bold ml-2 flex items-center gap-1">
                 Follow
              </button>
            </div>
            
            <h2 className="text-base font-medium line-clamp-2 mb-2 drop-shadow-md">{video.title} #viral #fyp</h2>
            
            <div className="flex items-center gap-2 text-sm opacity-90">
              <Music2 size={14} />
              <div className="w-32 overflow-hidden whitespace-nowrap">
                 <div className="animate-marquee">Original Sound - {video.channelName} • StreamioShort Music Library</div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ShortsPlayer;