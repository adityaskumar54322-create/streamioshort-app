import React, { useState } from 'react';
import { X, Upload, Radio, Smartphone, PlusCircle, ArrowLeft, History, Video } from 'lucide-react';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (title: string, channel: string) => void;
  onModeSelect: (mode: 'story' | 'video' | 'short' | 'live') => void;
}

const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onUpload, onModeSelect }) => {
  const [activeStep, setActiveStep] = useState<'menu' | 'upload_form'>('menu');
  const [title, setTitle] = useState('');

  if (!isOpen) return null;

  const handleUpload = () => {
      if (title) {
          onUpload(title, "Me");
          onClose();
          setActiveStep('menu');
      }
  };

  const CreationCard = ({ icon, title, subtitle, color, onClick }: any) => (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center bg-[#1e1e1e] border border-[#333] p-4 rounded-2xl gap-3 hover:bg-[#252525] active:scale-95 transition-all w-full aspect-square group"
    >
      <div className={`w-14 h-14 rounded-full flex items-center justify-center ${color} text-white shadow-lg group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <div className="text-center">
        <h3 className="text-white font-bold text-base">{title}</h3>
        <p className="text-gray-400 text-[10px] mt-1">{subtitle}</p>
      </div>
    </button>
  );

  return (
    <div className="fixed inset-0 z-[100] bg-[#0f0f0f] animate-in slide-in-from-bottom-5 duration-300 flex flex-col">
      
      {/* Header */}
      <div className="flex items-center justify-between p-4 md:p-6 border-b border-[#272727]">
        {activeStep === 'upload_form' ? (
           <button onClick={() => setActiveStep('menu')} className="p-2 text-white hover:bg-[#272727] rounded-full">
             <ArrowLeft size={28} />
           </button>
        ) : (
           <h1 className="text-xl font-bold text-white flex items-center gap-2">
             <PlusCircle className="text-[#1DA1F2]" /> Create New
           </h1>
        )}
        
        <button 
          onClick={() => { onClose(); setActiveStep('menu'); }} 
          className="p-2 bg-[#1e1e1e] hover:bg-[#333] rounded-full text-white transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        
        {activeStep === 'menu' && (
          <div className="max-w-2xl mx-auto h-full flex flex-col justify-center">
            
            {/* Grid - 2x2 for 4 options */}
            <div className="grid grid-cols-2 gap-4">
               {/* Moved Post Story to First Position */}
              <CreationCard 
                icon={<History size={28} />}
                title="Post Story"
                subtitle="Share a moment"
                color="bg-cyan-600"
                onClick={() => onModeSelect('story')}
              />
              <CreationCard 
                icon={<Smartphone size={28} />}
                title="Create Short"
                subtitle="60s vertical video"
                color="bg-red-600"
                onClick={() => onModeSelect('short')}
              />
              <CreationCard 
                icon={<Video size={28} />}
                title="Upload Video"
                subtitle="Record or Upload"
                color="bg-blue-600"
                onClick={() => onModeSelect('video')} 
              />
              <CreationCard 
                icon={<Radio size={28} />}
                title="Go Live"
                subtitle="Stream to fans"
                color="bg-purple-600"
                onClick={() => onModeSelect('live')}
              />
            </div>
            
            <div className="mt-8 text-center">
                <button 
                   onClick={() => setActiveStep('upload_form')}
                   className="text-sm text-gray-500 hover:text-white underline"
                >
                   Use legacy upload form
                </button>
            </div>
            
          </div>
        )}

        {activeStep === 'upload_form' && (
           <div className="max-w-2xl mx-auto flex flex-col items-center justify-center h-full">
              <div className="w-full bg-[#1e1e1e] border border-[#333] rounded-2xl p-8 shadow-2xl">
                 <div className="w-20 h-20 bg-[#272727] rounded-full flex items-center justify-center mx-auto mb-6">
                    <Upload size={40} className="text-[#1DA1F2]" />
                 </div>
                 <h2 className="text-2xl font-bold text-white text-center mb-6">Upload Video</h2>
                 
                 <div className="space-y-4">
                    <div>
                       <label className="text-sm text-gray-400 block mb-2">Video Title</label>
                       <input 
                          type="text" 
                          placeholder="My Awesome Video..." 
                          className="w-full bg-[#121212] border border-[#333] rounded-xl px-4 py-3 text-white outline-none focus:border-[#1DA1F2] transition-colors"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          autoFocus
                       />
                    </div>
                    <button 
                       onClick={handleUpload}
                       disabled={!title}
                       className="w-full bg-gradient-to-r from-[#1DA1F2] to-[#0077b5] text-white font-bold py-4 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                    >
                       Publish Video
                    </button>
                 </div>
              </div>
           </div>
        )}

      </div>
    </div>
  );
};

export default UploadModal;