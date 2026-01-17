import React from 'react';
import { Plus } from 'lucide-react';
import { Story } from '../types';
import { CURRENT_USER } from '../constants';

interface StoriesShelfProps {
  stories: Story[];
  onStoryClick: (story: Story) => void;
  onCreateStory: () => void;
}

const StoriesShelf: React.FC<StoriesShelfProps> = ({ stories, onStoryClick, onCreateStory }) => {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 pt-2 px-4 custom-scrollbar no-scrollbar border-b border-[#272727] mb-2">
      
      {/* Current User Story / Create Story */}
      <div 
        onClick={onCreateStory}
        className="flex flex-col items-center gap-1 cursor-pointer min-w-[70px] group"
      >
          <div className="w-16 h-16 rounded-full p-[2px] relative">
             <div className="w-full h-full rounded-full border-2 border-[#0f0f0f] overflow-hidden">
                <img 
                  src={CURRENT_USER.avatar} 
                  alt="My Story" 
                  className="w-full h-full object-cover filter brightness-90 group-hover:brightness-100 transition-all"
                />
             </div>
             {/* Plus Icon for 'Create Story' */}
             <div className="absolute bottom-0 right-0 w-5 h-5 bg-[#06b6d4] border-2 border-[#0f0f0f] rounded-full flex items-center justify-center text-white">
                <Plus size={14} strokeWidth={3} />
             </div>
          </div>
          <span className="text-xs text-gray-300 text-center truncate w-16">Post Story</span>
      </div>

      {/* View Only Stories */}
      {stories.map((story) => (
        <div 
          key={story.id} 
          onClick={() => onStoryClick(story)}
          className="flex flex-col items-center gap-1 cursor-pointer min-w-[70px] group"
        >
          <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-[#FF6F00] to-[#1DA1F2] group-hover:scale-105 transition-transform relative">
             <div className="w-full h-full rounded-full border-2 border-[#0f0f0f] overflow-hidden">
                <img 
                  src={story.channelAvatar} 
                  alt={story.channelName} 
                  className="w-full h-full object-cover"
                />
             </div>
             {/* Unread Indicator Dot (Mock) */}
             {!story.isViewed && (
               <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#06b6d4] border-2 border-[#0f0f0f] rounded-full"></div>
             )}
          </div>
          <span className="text-xs text-gray-300 text-center truncate w-16">{story.channelName}</span>
        </div>
      ))}
    </div>
  );
};

export default StoriesShelf;