import React, { useState } from 'react';
import { X, Camera, Mic, Image, Zap, Settings, RefreshCcw, Video as VideoIcon } from 'lucide-react';

export type CameraMode = 'story' | 'video' | 'short' | 'live';

interface UploadPageProps {
  onClose: () => void;
  initialMode?: CameraMode;
}

const UploadPage: React.FC<UploadPageProps> = ({ onClose, initialMode = 'short' }) => {
  const [mode, setMode] = useState<CameraMode>(initialMode);
  const [isRecording, setIsRecording] = useState(false);

  const MODES: CameraMode[] = ['story', 'video', 'short', 'live'];

  return (
    <div className="fixed inset-0 bg-black z-[60] flex flex-col animate-in fade-in duration-300">
      {/* Camera Viewfinder Placeholder */}
      <div className="flex-1 relative bg-[#1a1a1a] overflow-hidden rounded-b-3xl">
         <img src="https://picsum.photos/seed/camera/600/1000" className="w-full h-full object-cover opacity-60" alt="Viewfinder" />
         
         {/* Top Controls */}
         <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10 text-white">
            <button onClick={onClose} className="p-2 bg-black/20 backdrop-blur-md rounded-full"><X size={28} /></button>
            <div className="flex gap-4">
               <button className="flex flex-col items-center gap-1 p-2 bg-black/20 backdrop-blur-md rounded-full">
                 <Zap size={20} />
               </button>
               <button className="flex flex-col items-center gap-1 p-2 bg-black/20 backdrop-blur-md rounded-full">
                 <Settings size={20} />
               </button>
            </div>
         </div>

         {/* Right Sidebar Controls */}
         <div className="absolute top-24 right-4 flex flex-col gap-6 text-white z-10">
             <button className="flex flex-col items-center gap-1">
                <RefreshCcw size={24} />
                <span className="text-[10px] drop-shadow-md">Flip</span>
             </button>
             <button className="flex flex-col items-center gap-1">
                <div className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold">1x</div>
                <span className="text-[10px] drop-shadow-md">Speed</span>
             </button>
             <button className="flex flex-col items-center gap-1">
                <Mic size={24} />
                <span className="text-[10px] drop-shadow-md">Mic</span>
             </button>
         </div>
         
         {/* Recording Indicator */}
         {isRecording && (
             <div className="absolute top-8 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-red-500/80 px-3 py-1 rounded-full text-white text-xs font-bold animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full"></div> 00:00:12
             </div>
         )}
         
         {/* AI Tags Overlay (Mock) */}
         <div className="absolute bottom-20 left-4 flex gap-2">
            <div className="bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs text-[#06b6d4] border border-[#06b6d4]/30 flex items-center gap-1">
               <Zap size={12} /> AI Suggested: #StreamioLife
            </div>
         </div>
      </div>

      {/* Bottom Controls */}
      <div className="h-44 bg-black flex flex-col items-center justify-between py-6 px-4">
         
         {/* Mode Selector */}
         <div className="flex items-center justify-center gap-6 text-sm font-bold mb-6 w-full overflow-x-auto no-scrollbar mask-gradient">
            {MODES.map((m) => (
               <button 
                  key={m}
                  onClick={() => setMode(m)} 
                  className={`uppercase tracking-wider transition-all duration-200 px-2 ${mode === m ? 'text-white scale-110' : 'text-gray-600 hover:text-gray-400'}`}
               >
                  {m}
               </button>
            ))}
         </div>

         <div className="flex items-center justify-between w-full max-w-xs px-4">
            <button className="w-12 h-12 rounded-xl bg-[#1e1e1e] border border-gray-700 flex items-center justify-center text-white overflow-hidden">
               <img src="https://picsum.photos/seed/gallery/100/100" className="w-full h-full object-cover opacity-80" alt="Gallery" />
            </button>

            {/* Shutter Button */}
            <button 
               onClick={() => setIsRecording(!isRecording)}
               className={`w-20 h-20 rounded-full border-4 flex items-center justify-center transition-all duration-300 ${
                  mode === 'live' ? 'border-red-600' : 
                  mode === 'story' ? 'border-cyan-500' : 'border-white'
               } ${isRecording ? 'scale-95' : 'hover:scale-105'}`}
            >
               <div className={`w-16 h-16 rounded-full transition-all duration-300 ${
                  isRecording ? 'rounded-lg scale-50' : ''
               } ${
                  mode === 'live' ? 'bg-red-600' : 
                  mode === 'story' ? 'bg-cyan-500' : 'bg-white'
               }`}></div>
            </button>

            <button className="w-12 h-12 rounded-full bg-[#1e1e1e] flex items-center justify-center text-white border border-gray-700">
               <Camera size={22} />
            </button>
         </div>
      </div>
    </div>
  );
};

export default UploadPage;