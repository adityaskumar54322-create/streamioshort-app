import React from 'react';
import { MoreVertical, CheckCircle2, Sparkles, Trash2, Edit2 } from 'lucide-react';
import { Video } from '../types';

interface VideoCardProps {
  video: Video;
  layout?: 'vertical' | 'horizontal';
  onClick?: () => void;
  onChannelClick?: (e: React.MouseEvent) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, layout = 'vertical', onClick, onChannelClick }) => {
  const isHorizontal = layout === 'horizontal';

  const handleChannelClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onChannelClick) onChannelClick(e);
  };

  return (
    <div 
      onClick={onClick}
      className={`flex ${isHorizontal ? 'flex-row gap-2' : 'flex-col gap-3'} cursor-pointer group w-full`}
    >
      {/* Thumbnail Container */}
      <div className={`relative ${isHorizontal ? 'w-40 min-w-[160px] aspect-video' : 'aspect-video w-full'} rounded-xl overflow-hidden bg-[#202020]`}>
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
        />
        <div className="absolute bottom-1.5 right-1.5 bg-black/80 text-white text-xs font-medium px-1.5 py-0.5 rounded">
          {video.duration}
        </div>
        {video.isAiGenerated && (
           <div className="absolute top-1.5 left-1.5 bg-purple-600/90 text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
             <Sparkles size={10} /> AI
           </div>
        )}
      </div>

      {/* Info Container */}
      <div className={`flex ${isHorizontal ? 'gap-2 items-start' : 'gap-3 px-1'}`}>
        {!isHorizontal && (
          <div className="flex-shrink-0" onClick={handleChannelClick}>
            <img 
              src={video.channelAvatar} 
              alt={video.channelName} 
              className="w-9 h-9 rounded-full object-cover bg-gray-700 hover:scale-110 transition-transform" 
            />
          </div>
        )}
        
        <div className="flex flex-col flex-1 min-w-0">
          <h3 className={`text-white font-semibold ${isHorizontal ? 'text-sm line-clamp-2' : 'text-base line-clamp-2'} leading-snug mb-1 group-hover:text-blue-300 transition-colors`}>
            {video.title}
          </h3>
          <div className="text-gray-400 text-xs sm:text-sm flex flex-col">
            <div 
              className="flex items-center gap-1 hover:text-white transition-colors w-fit"
              onClick={handleChannelClick}
            >
              {video.channelName}
              {!isHorizontal && <CheckCircle2 size={12} className="text-gray-400" />}
            </div>
            <div className="flex items-center gap-1">
              <span>{video.views}</span>
              <span className="text-[10px]">•</span>
              <span>{video.postedAt}</span>
            </div>
          </div>
        </div>

        {!isHorizontal && (
          <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
             <button className="p-1 hover:bg-[#272727] rounded-full text-white">
               <MoreVertical size={18} />
             </button>
          </div>
        )}
        {isHorizontal && (
           <div className="flex-shrink-0">
             <button className="p-1 hover:bg-[#272727] rounded-full text-white">
               <MoreVertical size={16} />
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoCard;