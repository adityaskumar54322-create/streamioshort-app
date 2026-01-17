import React from 'react';
import { MoreVertical } from 'lucide-react';
import { Short } from '../types';

interface ShortsShelfProps {
  shorts: Short[];
  onShortClick: (short: Short) => void;
}

const ShortsShelf: React.FC<ShortsShelfProps> = ({ shorts, onShortClick }) => {
  return (
    <div className="mb-4 mt-2 border-t border-[#272727] pt-4 pb-2">
      <div className="flex items-center gap-2 mb-4 px-4">
        <img src="https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/zap.svg" className="w-6 h-6 invert text-red-500" alt="Shorts" style={{ filter: 'invert(16%) sepia(96%) saturate(6968%) hue-rotate(358deg) brightness(98%) contrast(114%)' }} />
        <h2 className="text-xl font-bold text-white">Shorts</h2>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar px-4 no-scrollbar">
        {shorts.map((short) => (
          <div 
            key={short.id} 
            className="min-w-[150px] max-w-[150px] cursor-pointer group"
            onClick={() => onShortClick(short)}
          >
            <div className="relative aspect-[9/16] rounded-xl overflow-hidden mb-2">
              <img src={short.thumbnail} alt={short.title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
              <div className="absolute top-2 right-2">
                 <button className="p-1 hover:bg-black/40 rounded-full text-white">
                   <MoreVertical size={16} />
                 </button>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/60 to-transparent">
                  <span className="text-white text-xs font-bold drop-shadow-md flex items-center gap-1">
                      {short.views}
                  </span>
              </div>
            </div>
            <h3 className="text-white font-semibold text-sm line-clamp-2 leading-snug mb-1 group-hover:text-gray-200">
              {short.title}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShortsShelf;