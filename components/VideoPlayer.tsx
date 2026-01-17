import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Maximize, Settings, RotateCcw, Volume2, VolumeX, Check, RotateCw } from 'lucide-react';

interface VideoPlayerProps {
  src?: string;
  thumbnail: string;
  onViewCount: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, thumbnail, onViewCount }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [quality, setQuality] = useState('Auto');
  const [showControls, setShowControls] = useState(true); // Default to true initially so user knows controls exist
  const [viewCounted, setViewCounted] = useState(false);
  const controlsTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Mock video URL for demo purposes if src is missing
  const videoUrl = src || "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

  // Function to hide controls after a delay
  const hideControlsTimer = () => {
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
      }
    }, 3000); // Hide after 3 seconds
  };

  // Toggle controls visibility on screen tap
  const handleScreenTap = () => {
    if (!showControls) {
      setShowControls(true);
      hideControlsTimer();
    } else {
      // If controls are already showing, tapping the screen (not a button) hides them
      setShowControls(false);
    }
  };

  // Handle Play/Pause
  const togglePlay = (e?: React.MouseEvent) => {
    e?.stopPropagation(); // Prevent screen tap event
    
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setShowControls(true); // Keep controls visible when paused
        if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
      } else {
        videoRef.current.play();
        hideControlsTimer(); // Start timer to hide controls
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Skip 10s
  const skip = (seconds: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (videoRef.current) {
      videoRef.current.currentTime += seconds;
      setShowControls(true);
      hideControlsTimer();
    }
  };

  // Handle Progress Update
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const dur = videoRef.current.duration;
      setCurrentTime(current);
      setDuration(dur);
      setProgress((current / dur) * 100);

      if (!viewCounted && current > 3) {
        onViewCount();
        setViewCounted(true);
      }
    }
  };

  // Handle Seek
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation(); // Prevent hiding controls
    const val = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = (val / 100) * videoRef.current.duration;
      setProgress(val);
      hideControlsTimer(); // Reset timer
    }
  };

  const toggleFullscreen = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current?.parentElement) {
      if (!document.fullscreenElement) {
        videoRef.current.parentElement.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  // Initial setup
  useEffect(() => {
    if(isPlaying) hideControlsTimer();
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    }
  }, [isPlaying]);

  return (
    <div 
      className="relative group bg-black w-full aspect-video transition-all duration-300 rounded-xl overflow-hidden shadow-2xl select-none"
      onClick={handleScreenTap}
      onMouseLeave={() => isPlaying && setShowControls(false)}
      onMouseMove={() => {
        if(!showControls) {
           setShowControls(true);
           hideControlsTimer();
        }
      }}
    >
      <video
        ref={videoRef}
        src={videoUrl}
        poster={thumbnail}
        className="w-full h-full object-contain"
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => { setIsPlaying(false); setShowControls(true); }}
        playsInline
      />

      {/* Center Controls Overlay (Play/Pause/Skip) */}
      <div 
        className={`absolute inset-0 flex items-center justify-center gap-8 md:gap-16 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px] ${showControls ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
      >
         {/* Rewind 10s */}
         <button 
           onClick={(e) => skip(-10, e)} 
           className="p-3 md:p-4 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transform active:scale-95 transition-all"
         >
            <RotateCcw size={24} />
            <span className="sr-only">-10s</span>
         </button>

         {/* Play/Pause Main */}
         <button 
           onClick={togglePlay} 
           className="p-5 md:p-6 rounded-full bg-white/20 hover:bg-red-600/90 text-white backdrop-blur-md transform active:scale-95 transition-all shadow-lg"
         >
            {isPlaying ? <Pause size={32} fill="white" /> : <Play size={32} fill="white" className="ml-1" />}
         </button>

         {/* Forward 10s */}
         <button 
           onClick={(e) => skip(10, e)} 
           className="p-3 md:p-4 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md transform active:scale-95 transition-all"
         >
            <RotateCw size={24} />
            <span className="sr-only">+10s</span>
         </button>
      </div>

      {/* Bottom Controls Bar */}
      <div 
        className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex flex-col justify-end p-3 transition-opacity duration-300 ${showControls ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
        onClick={(e) => e.stopPropagation()} // Clicking bar shouldn't toggle visibility
      >
        
        {/* Progress Bar */}
        <div className="w-full h-1 bg-white/30 rounded-full mb-4 relative cursor-pointer group/slider hover:h-1.5 transition-all">
          <div 
            className="absolute top-0 left-0 h-full bg-[#f00] rounded-full z-10" 
            style={{ width: `${progress}%` }}
          >
             <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-[#f00] rounded-full scale-0 group-hover/slider:scale-100 transition-transform shadow"></div>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={progress} 
            onChange={handleSeek}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
          />
        </div>

        {/* Control Buttons Row */}
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <button onClick={togglePlay} className="hover:text-[#f00] transition-colors">
              {isPlaying ? <Pause size={20} fill="white" /> : <Play size={20} fill="white" />}
            </button>
            <div className="flex items-center gap-2">
               <button onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted); if(videoRef.current) videoRef.current.muted = !isMuted; }}>
                 {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
               </button>
            </div>
            <span className="text-[10px] md:text-xs font-medium opacity-90 font-mono">
              {formatTime(currentTime)} / {formatTime(duration || 0)}
            </span>
          </div>

          <div className="flex items-center gap-4">
             <div className="relative">
                <button 
                  onClick={(e) => { e.stopPropagation(); setShowSettings(!showSettings); }} 
                  className={`hover:text-[#f00] transition-transform ${showSettings ? 'rotate-90' : ''}`}
                >
                  <Settings size={18} />
                </button>
                
                {/* Settings Menu */}
                {showSettings && (
                  <div className="absolute bottom-10 right-0 bg-[#1e1e1e]/95 backdrop-blur-md border border-[#333] rounded-xl p-3 w-48 shadow-xl animate-in slide-in-from-bottom-2 z-50">
                     <div className="mb-2 border-b border-[#333] pb-2">
                       <h4 className="text-[10px] text-gray-400 uppercase font-bold mb-1 px-1">Quality</h4>
                       {['Auto', '1080p', '720p', '480p'].map(q => (
                         <button 
                           key={q}
                           onClick={(e) => { e.stopPropagation(); setQuality(q); setShowSettings(false); }}
                           className="w-full text-left px-2 py-1 text-xs hover:bg-[#333] rounded flex justify-between items-center text-gray-200"
                         >
                           {q}
                           {quality === q && <Check size={12} className="text-[#f00]" />}
                         </button>
                       ))}
                    </div>
                    <div>
                       <h4 className="text-[10px] text-gray-400 uppercase font-bold mb-1 px-1">Speed</h4>
                       {[0.5, 1, 1.5, 2].map(s => (
                         <button 
                           key={s}
                           onClick={(e) => { e.stopPropagation(); if(videoRef.current) videoRef.current.playbackRate = s; setPlaybackSpeed(s); setShowSettings(false); }}
                           className="w-full text-left px-2 py-1 text-xs hover:bg-[#333] rounded flex justify-between items-center text-gray-200"
                         >
                           {s === 1 ? 'Normal' : `${s}x`}
                           {playbackSpeed === s && <Check size={12} className="text-[#f00]" />}
                         </button>
                       ))}
                    </div>
                  </div>
                )}
             </div>
             <button onClick={toggleFullscreen} className="hover:text-[#f00]">
               <Maximize size={18} />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;