import React, { useEffect, useState } from 'react';
import { X, MoreVertical, Heart, Send } from 'lucide-react';
import { Story } from '../types';

interface StoryViewerProps {
  story: Story;
  onClose: () => void;
  onNext: () => void;
}

const StoryViewer: React.FC<StoryViewerProps> = ({ story, onClose, onNext }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          onNext();
          return 100;
        }
        return prev + 1; // 5 seconds duration approx (100 steps * 50ms)
      });
    }, 50);

    return () => clearInterval(interval);
  }, [story, onNext]);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center">
      {/* Desktop overlay background */}
      <div className="absolute inset-0 bg-black/90 blur-xl" style={{ backgroundImage: `url(${story.imageUrl})`, backgroundSize: 'cover', opacity: 0.3 }}></div>

      {/* Story Container */}
      <div className="relative w-full max-w-md h-full md:h-[90vh] bg-[#1a1a1a] md:rounded-xl overflow-hidden shadow-2xl flex flex-col">
        
        {/* Progress Bar */}
        <div className="absolute top-2 left-2 right-2 flex gap-1 z-20">
          <div className="h-1 bg-white/30 flex-1 rounded-full overflow-hidden">
             <div className="h-full bg-white transition-all duration-75 ease-linear" style={{ width: `${progress}%` }}></div>
          </div>
        </div>

        {/* Header */}
        <div className="absolute top-6 left-0 right-0 px-4 py-2 flex justify-between items-center z-20 bg-gradient-to-b from-black/60 to-transparent">
          <div className="flex items-center gap-3">
             <img src={story.channelAvatar} className="w-8 h-8 rounded-full border border-white/50" alt="" />
             <div className="flex flex-col text-white">
                <span className="font-bold text-sm flex items-center gap-2">
                   {story.channelName} 
                   <span className="text-white/60 font-normal text-xs">{story.time}</span>
                </span>
             </div>
          </div>
          <div className="flex items-center gap-4 text-white">
             <button><MoreVertical size={20} /></button>
             <button onClick={onClose}><X size={24} /></button>
          </div>
        </div>

        {/* Story Content */}
        <div className="flex-1 relative bg-black flex items-center justify-center">
           <img src={story.imageUrl} alt="Story" className="w-full h-full object-cover" />
           
           {/* Navigation Tap Areas */}
           <div className="absolute inset-0 flex">
              <div className="w-1/3 h-full" onClick={() => setProgress(100)}></div> {/* Left: could go back, currently just acts as placeholder */}
              <div className="w-2/3 h-full" onClick={() => setProgress(100)}></div> {/* Right: Skip */}
           </div>
        </div>

        {/* Footer Input */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent z-20 flex items-center gap-3">
           <input 
             type="text" 
             placeholder="Send a message" 
             className="bg-white/20 border border-white/30 rounded-full px-4 py-2.5 text-sm text-white placeholder-white/70 w-full backdrop-blur-md focus:outline-none"
           />
           <button className="text-white hover:scale-110 transition-transform"><Heart size={28} /></button>
           <button className="text-white hover:scale-110 transition-transform"><Send size={24} /></button>
        </div>
      </div>
    </div>
  );
};

export default StoryViewer;