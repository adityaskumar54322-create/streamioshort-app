import React, { useState } from 'react';
import { Search, TrendingUp, X, Clock, PlayCircle } from 'lucide-react';
import { TRENDING_TAGS, INITIAL_VIDEOS } from '../constants';
import { Video } from '../types';

const SearchPage = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Video[]>([]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock search logic
    const filtered = INITIAL_VIDEOS.filter(v => v.title.toLowerCase().includes(query.toLowerCase()));
    setResults(filtered);
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] pt-4 pb-20 px-4">
      {/* Search Input */}
      <form onSubmit={handleSearch} className="flex items-center gap-2 mb-6">
        <div className="flex-1 relative">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
           <input 
             type="text" 
             value={query} 
             onChange={(e) => setQuery(e.target.value)}
             placeholder="Search users, videos, tags..." 
             className="w-full bg-[#1e1e1e] border border-[#333] rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-[#6366f1]"
             autoFocus
           />
           {query && (
             <button type="button" onClick={() => {setQuery(''); setResults([])}} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
               <X size={16} />
             </button>
           )}
        </div>
      </form>

      {/* Default View: Trending */}
      {!query && (
        <div className="animate-in fade-in duration-300">
           <div className="flex items-center gap-2 text-[#06b6d4] mb-4">
              <TrendingUp size={20} />
              <h2 className="font-bold text-lg">Trending Now</h2>
           </div>
           
           <div className="flex flex-wrap gap-2 mb-8">
              {TRENDING_TAGS.map(tag => (
                <span key={tag} className="bg-[#1e1e1e] border border-[#333] px-4 py-2 rounded-full text-sm text-gray-300 hover:bg-[#272727] cursor-pointer transition-colors">
                   {tag}
                </span>
              ))}
           </div>

           <div className="flex items-center gap-2 text-gray-400 mb-4">
              <Clock size={20} />
              <h2 className="font-bold text-lg">Recent Searches</h2>
           </div>
           <div className="space-y-4">
              {['Futuristic UI Design', 'Neon City Gameplay', 'React Native Tutorial'].map(s => (
                <div key={s} className="flex items-center justify-between py-2 border-b border-[#1e1e1e] cursor-pointer">
                   <span className="text-white">{s}</span>
                   <X size={14} className="text-gray-600" />
                </div>
              ))}
           </div>
        </div>
      )}

      {/* Results View */}
      {query && (
        <div className="space-y-4">
           {results.length === 0 ? (
             <div className="text-center text-gray-500 mt-10">No results found for "{query}"</div>
           ) : (
             results.map(video => (
               <div key={video.id} className="flex gap-4 bg-[#1e1e1e] p-3 rounded-xl">
                  <div className="w-32 h-20 bg-gray-800 rounded-lg overflow-hidden relative shrink-0">
                     <img src={video.thumbnail} className="w-full h-full object-cover" alt="" />
                     <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <PlayCircle size={24} className="text-white opacity-80" />
                     </div>
                  </div>
                  <div className="flex-1">
                     <h3 className="text-white font-medium text-sm line-clamp-2">{video.title}</h3>
                     <p className="text-gray-400 text-xs mt-1">{video.channelName}</p>
                     <p className="text-gray-500 text-xs mt-1">{video.views} views</p>
                  </div>
               </div>
             ))
           )}
        </div>
      )}
    </div>
  );
};

export default SearchPage;
