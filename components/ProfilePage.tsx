import React, { useState, useRef, useMemo } from 'react';
import { Settings, Search, MoreVertical, BarChart2, Bell, PlaySquare, Clock, ThumbsUp, Download, ChevronRight, User, Film, PlayCircle, LogOut, ArrowLeft, Plus, Camera, Trash2, Edit2, Share2, Grid, List, UserPlus, Check, X, Image as ImageIcon, Save } from 'lucide-react';
import { UserProfile, Video } from '../types';
import { INITIAL_VIDEOS, CURRENT_USER } from '../constants';
import VideoCard from './VideoCard';

interface ProfilePageProps {
  user: UserProfile;
  onOpenSettings: () => void;
  onVideoClick: (video: any) => void;
  isCurrentUser: boolean;
  isLoggedIn?: boolean;
  onLoginClick?: () => void;
  myVideos?: Video[];
  downloadedVideos?: Video[];
  onDeleteVideo?: (id: string) => void;
  onUpdateVideo?: (video: Video) => void;
  onAnalyticsClick?: () => void;
}

type TabType = 'Videos' | 'Shorts' | 'Playlists' | 'Posts';

const ProfilePage: React.FC<ProfilePageProps> = ({ 
  user, 
  onOpenSettings, 
  onVideoClick, 
  isCurrentUser, 
  isLoggedIn = true, 
  onLoginClick,
  myVideos = [],
  downloadedVideos = [],
  onDeleteVideo,
  onUpdateVideo,
  onAnalyticsClick
}) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('Videos');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [showAccountModal, setShowAccountModal] = useState(false);
  
  // Edit Video State
  const [editingVideo, setEditingVideo] = useState<Video | null>(null);

  // Image State for Profile Editing
  const [coverImage, setCoverImage] = useState(user.coverImage);
  const [avatarImage, setAvatarImage] = useState(user.avatar);
  
  // File Input Refs
  const coverInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'cover' | 'avatar') => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      if (type === 'cover') setCoverImage(imageUrl);
      else setAvatarImage(imageUrl);
    }
  };

  // Filter videos based on Tab
  const displayedContent = useMemo(() => {
    const videos = isCurrentUser ? myVideos : INITIAL_VIDEOS;
    if (activeTab === 'Videos') return videos.filter(v => v.type === 'video' || v.type === 'live');
    if (activeTab === 'Shorts') return videos.filter(v => v.type === 'short');
    return [];
  }, [myVideos, isCurrentUser, activeTab]);

  // Toggle 3-dot menu
  const toggleMenu = (e: React.MouseEvent, id: string) => {
      e.stopPropagation();
      setOpenMenuId(openMenuId === id ? null : id);
  };

  // Close menu when clicking elsewhere
  const handleOutsideClick = () => {
      if (openMenuId) setOpenMenuId(null);
  };

  const openEditModal = (video: Video) => {
    setEditingVideo({...video}); // Clone to avoid direct mutation before save
    setOpenMenuId(null);
  };

  // --- ACCOUNT SWITCHER MODAL ---
  const AccountSwitcher = () => (
      <div className="fixed inset-0 z-[100] bg-black/60 flex items-end sm:items-center justify-center animate-in fade-in" onClick={() => setShowAccountModal(false)}>
          <div className="bg-[#1e1e1e] w-full max-w-sm rounded-t-2xl sm:rounded-xl p-4 animate-in slide-in-from-bottom-10" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-4 border-b border-[#333] pb-2">
                  <h3 className="text-white font-bold">Accounts</h3>
                  <button onClick={() => setShowAccountModal(false)}><ChevronRight className="rotate-90 text-gray-400" /></button>
              </div>
              <div className="space-y-2">
                  <div className="flex items-center gap-3 p-2 bg-[#272727] rounded-lg border border-[#3ea6ff]">
                      <img src={CURRENT_USER.avatar} className="w-10 h-10 rounded-full" alt="" />
                      <div className="flex-1">
                          <div className="text-sm font-bold text-white">{CURRENT_USER.username}</div>
                          <div className="text-xs text-gray-400">{CURRENT_USER.handle}</div>
                      </div>
                      <Check size={18} className="text-[#3ea6ff]" />
                  </div>
                  <div className="flex items-center gap-3 p-2 hover:bg-[#272727] rounded-lg cursor-pointer">
                      <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">G</div>
                      <div className="flex-1">
                          <div className="text-sm font-bold text-white">Gaming Alt</div>
                          <div className="text-xs text-gray-400">@gamingalt123</div>
                      </div>
                  </div>
                  <div className="flex items-center gap-3 p-2 hover:bg-[#272727] rounded-lg cursor-pointer mt-2 border-t border-[#333] pt-3">
                      <div className="w-10 h-10 rounded-full bg-[#333] flex items-center justify-center text-gray-400">
                          <Plus size={20} />
                      </div>
                      <div className="text-sm font-medium text-white">Add account</div>
                  </div>
              </div>
          </div>
      </div>
  );

  // --- EDIT VIDEO MODAL ---
  const EditVideoModal = () => {
    if (!editingVideo) return null;
    const thumbInputRef = useRef<HTMLInputElement>(null);

    const handleThumbUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        const url = URL.createObjectURL(e.target.files[0]);
        setEditingVideo({ ...editingVideo, thumbnail: url });
      }
    };

    return (
      <div className="fixed inset-0 z-[200] bg-black/80 flex items-center justify-center p-4 animate-in fade-in">
         <div className="bg-[#1e1e1e] w-full max-w-lg rounded-xl border border-[#333] flex flex-col max-h-[90vh] overflow-hidden shadow-2xl animate-in slide-in-from-bottom-5">
            {/* Header */}
            <div className="flex justify-between items-center p-4 border-b border-[#333]">
               <h2 className="text-lg font-bold text-white">Edit Video Details</h2>
               <button onClick={() => setEditingVideo(null)}><X size={24} className="text-gray-400" /></button>
            </div>

            {/* Scrollable Form */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
               
               {/* Thumbnail Edit */}
               <div>
                  <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">Thumbnail</label>
                  <div 
                    className="relative w-full aspect-video rounded-lg overflow-hidden group cursor-pointer border border-[#333]"
                    onClick={() => thumbInputRef.current?.click()}
                  >
                     <img src={editingVideo.thumbnail} className="w-full h-full object-cover opacity-80 group-hover:opacity-50 transition-opacity" alt="Thumb" />
                     <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ImageIcon size={32} className="text-white mb-2" />
                        <span className="text-xs font-bold text-white bg-black/50 px-2 py-1 rounded">Change Thumbnail</span>
                     </div>
                     <input type="file" ref={thumbInputRef} onChange={handleThumbUpdate} className="hidden" accept="image/*" />
                  </div>
               </div>

               {/* Title */}
               <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Title</label>
                  <input 
                    type="text" 
                    value={editingVideo.title} 
                    onChange={(e) => setEditingVideo({...editingVideo, title: e.target.value})}
                    className="w-full bg-[#121212] border border-[#333] rounded-lg p-3 text-white text-sm focus:border-[#3ea6ff] outline-none"
                  />
               </div>

               {/* Description */}
               <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Description</label>
                  <textarea 
                    value={editingVideo.description || ''} 
                    onChange={(e) => setEditingVideo({...editingVideo, description: e.target.value})}
                    className="w-full bg-[#121212] border border-[#333] rounded-lg p-3 text-white text-sm focus:border-[#3ea6ff] outline-none min-h-[100px]"
                    placeholder="Tell viewers about your video..."
                  />
               </div>

               {/* Tags */}
               <div>
                  <label className="block text-xs font-bold text-gray-400 mb-1 uppercase">Tags</label>
                  <input 
                    type="text" 
                    value={editingVideo.tags?.join(', ') || ''} 
                    onChange={(e) => setEditingVideo({...editingVideo, tags: e.target.value.split(',').map(t => t.trim())})}
                    className="w-full bg-[#121212] border border-[#333] rounded-lg p-3 text-white text-sm focus:border-[#3ea6ff] outline-none"
                    placeholder="gaming, react, tutorial (comma separated)"
                  />
               </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-[#333] flex justify-end gap-3">
               <button 
                  onClick={() => setEditingVideo(null)}
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white"
               >
                  Cancel
               </button>
               <button 
                  onClick={() => {
                     onUpdateVideo?.(editingVideo);
                     setEditingVideo(null);
                  }}
                  className="px-6 py-2 bg-[#3ea6ff] text-black text-sm font-bold rounded-full hover:bg-[#65b8ff] flex items-center gap-2"
               >
                  <Save size={16} /> Save
               </button>
            </div>
         </div>
      </div>
    );
  };

  // --- LOGIC: GUEST VIEW ---
  if (isCurrentUser && !isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] flex flex-col items-center justify-center p-6 text-center pb-20">
        <div className="w-20 h-20 bg-[#1e1e1e] rounded-full flex items-center justify-center mb-6">
           <User size={40} className="text-gray-400" />
        </div>
        <h1 className="text-lg font-bold text-white mb-2">You're not signed in</h1>
        <button onClick={onLoginClick} className="bg-[#3ea6ff] text-black font-semibold px-6 py-2.5 rounded-full mt-4">Sign In</button>
      </div>
    );
  }

  // --- LOGIC: MAIN PROFILE VIEW ---
  return (
      <div className="min-h-screen bg-[#0f0f0f] pb-24 overflow-y-auto" onClick={handleOutsideClick}>
         {showAccountModal && <AccountSwitcher />}
         {editingVideo && <EditVideoModal />}

         <input type="file" ref={coverInputRef} onChange={(e) => handleImageChange(e, 'cover')} className="hidden" accept="image/*" />
         <input type="file" ref={avatarInputRef} onChange={(e) => handleImageChange(e, 'avatar')} className="hidden" accept="image/*" />

         {/* 1. Banner (Fixed Aspect Ratio: YouTube style mobile banner) */}
         <div className="w-full h-32 sm:h-48 md:h-60 bg-gray-800 relative group">
             <img src={coverImage} className="w-full h-full object-cover" alt="Cover" />
             {isCurrentUser && (
                 <button onClick={() => coverInputRef.current?.click()} className="absolute top-2 right-2 bg-black/60 text-white p-2 rounded-full backdrop-blur-sm">
                    <Camera size={18} />
                 </button>
             )}
         </div>

         {/* 2. Profile Info */}
         <div className="px-4 mb-2 relative">
            <div className="flex flex-col md:flex-row items-start md:items-end gap-3 -mt-10 mb-2">
                <div className="relative group shrink-0">
                   <img src={avatarImage} className="w-24 h-24 rounded-full border-4 border-[#0f0f0f] object-cover bg-[#1e1e1e]" alt="Avatar" />
                   {isCurrentUser && (
                       <button onClick={() => avatarInputRef.current?.click()} className="absolute bottom-1 right-1 bg-black/60 text-white p-1.5 rounded-full border border-[#0f0f0f]">
                          <Camera size={14} />
                       </button>
                   )}
                </div>
                <div className="flex-1 min-w-0 pt-2 md:pb-2">
                   <h1 className="text-2xl font-bold text-white truncate">{user.username}</h1>
                   <div className="text-xs text-gray-400 flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-white">{user.handle}</span>
                      <span>•</span>
                      <span>{user.followers} subscribers</span>
                      <span>•</span>
                      <span>{myVideos.length} videos</span>
                   </div>
                   <p className="text-xs text-gray-400 mt-1 line-clamp-1">{user.bio}</p>
                </div>
            </div>

            {/* Action Buttons */}
            {isCurrentUser ? (
                <div className="flex gap-2 w-full mt-2 overflow-x-auto no-scrollbar">
                    <button 
                        onClick={() => setShowAccountModal(true)}
                        className="bg-[#272727] text-white text-xs font-medium px-4 py-2 rounded-full flex items-center gap-1.5 whitespace-nowrap border border-[#333] hover:bg-[#3f3f3f]"
                    >
                        <User size={16} /> Switch Account
                    </button>
                    <button 
                        onClick={onOpenSettings}
                        className="bg-[#272727] text-white text-xs font-medium px-4 py-2 rounded-full flex items-center gap-1.5 whitespace-nowrap border border-[#333] hover:bg-[#3f3f3f]"
                    >
                        <Settings size={16} /> Settings
                    </button>
                    <button 
                        onClick={onAnalyticsClick}
                        className="bg-[#272727] text-white text-xs font-medium px-4 py-2 rounded-full flex items-center gap-1.5 whitespace-nowrap border border-[#333] hover:bg-[#3f3f3f]"
                    >
                        <BarChart2 size={16} /> Analytics
                    </button>
                </div>
            ) : (
                <button 
                    onClick={() => setIsSubscribed(!isSubscribed)}
                    className={`w-full mt-2 py-2 rounded-full font-medium text-sm transition-colors ${isSubscribed ? 'bg-[#272727] text-white' : 'bg-white text-black'}`}
                >
                    {isSubscribed ? 'Subscribed' : 'Subscribe'}
                </button>
            )}
         </div>

         {/* 3. TABS (Separated Content) */}
         <div className="sticky top-0 bg-[#0f0f0f] z-20 border-b border-[#272727] mt-4">
             <div className="flex px-2 overflow-x-auto no-scrollbar">
                 {['Videos', 'Shorts', 'Playlists', 'Posts'].map((tab) => (
                     <button 
                         key={tab}
                         onClick={() => setActiveTab(tab as TabType)}
                         className={`flex-1 min-w-[80px] py-3 text-sm font-bold uppercase tracking-wide relative whitespace-nowrap transition-colors ${activeTab === tab ? 'text-white' : 'text-gray-500 hover:text-gray-300'}`}
                     >
                         {tab}
                         {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-t-full"></div>}
                     </button>
                 ))}
             </div>
         </div>

         {/* 4. CONTENT AREA */}
         <div className="min-h-[300px] px-2 py-4">
             
             {/* VIDEOS TAB */}
             {activeTab === 'Videos' && (
                 <div className="flex flex-col gap-2">
                     {displayedContent.length === 0 ? <EmptyState text="No videos yet" /> : displayedContent.map(video => (
                         <div key={video.id} className="flex gap-3 relative group active:bg-[#1a1a1a] p-2 rounded-lg transition-colors">
                             <div className="w-36 aspect-video bg-gray-800 rounded-lg overflow-hidden shrink-0" onClick={() => onVideoClick(video)}>
                                 <img src={video.thumbnail} className="w-full h-full object-cover" alt="" />
                                 <div className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] px-1 rounded">{video.duration}</div>
                             </div>
                             <div className="flex-1 min-w-0 py-1" onClick={() => onVideoClick(video)}>
                                 <h3 className="text-sm font-medium text-white line-clamp-2 leading-snug mb-1">{video.title}</h3>
                                 <div className="text-xs text-gray-400">{video.views} views • {video.postedAt}</div>
                                 {video.description && <p className="text-[10px] text-gray-500 mt-1 line-clamp-1">{video.description}</p>}
                             </div>
                             
                             {/* 3-DOT MENU BUTTON */}
                             <div className="shrink-0 relative">
                                 <button onClick={(e) => toggleMenu(e, video.id)} className="p-2 text-white hover:bg-[#272727] rounded-full">
                                     <MoreVertical size={18} />
                                 </button>
                                 
                                 {/* DROPDOWN */}
                                 {openMenuId === video.id && (
                                     <div className="absolute top-8 right-0 bg-[#272727] rounded-xl shadow-xl z-30 w-36 overflow-hidden border border-[#3f3f3f]">
                                         <button 
                                            onClick={(e) => { e.stopPropagation(); openEditModal(video); }}
                                            className="w-full text-left px-4 py-3 text-white text-xs hover:bg-[#3f3f3f] flex items-center gap-2"
                                         >
                                             <Edit2 size={14} /> Edit
                                         </button>
                                         <button className="w-full text-left px-4 py-3 text-white text-xs hover:bg-[#3f3f3f] flex items-center gap-2">
                                             <Share2 size={14} /> Share
                                         </button>
                                         {isCurrentUser && (
                                            <button 
                                                onClick={(e) => { e.stopPropagation(); onDeleteVideo?.(video.id); }}
                                                className="w-full text-left px-4 py-3 text-red-400 text-xs hover:bg-[#3f3f3f] flex items-center gap-2"
                                            >
                                                <Trash2 size={14} /> Delete
                                            </button>
                                         )}
                                     </div>
                                 )}
                             </div>
                         </div>
                     ))}
                 </div>
             )}

             {/* SHORTS TAB */}
             {activeTab === 'Shorts' && (
                 <div className="grid grid-cols-3 gap-2">
                     {displayedContent.length === 0 ? <EmptyState text="No shorts yet" /> : displayedContent.map(video => (
                         <div key={video.id} className="aspect-[9/16] relative rounded-lg overflow-hidden bg-gray-800 group">
                             <img src={video.thumbnail} className="w-full h-full object-cover" alt="" onClick={() => onVideoClick(video)} />
                             <div className="absolute top-1 right-1 z-10">
                                 <button onClick={(e) => toggleMenu(e, video.id)} className="p-1 bg-black/40 rounded-full text-white backdrop-blur-sm">
                                     <MoreVertical size={14} />
                                 </button>
                             </div>
                             <div className="absolute bottom-2 left-2 text-white font-bold text-xs drop-shadow-md">{video.views}</div>

                             {/* Context Menu for Short */}
                             {openMenuId === video.id && (
                                 <div className="absolute top-8 right-1 bg-[#272727] rounded-lg shadow-xl z-30 w-28 overflow-hidden border border-[#3f3f3f]">
                                     <button 
                                        className="w-full text-left px-3 py-2 text-white text-[10px] hover:bg-[#3f3f3f]"
                                        onClick={(e) => { e.stopPropagation(); openEditModal(video); }}
                                     >
                                        Edit
                                     </button>
                                     <button className="w-full text-left px-3 py-2 text-red-400 text-[10px] hover:bg-[#3f3f3f]" onClick={() => onDeleteVideo?.(video.id)}>Delete</button>
                                 </div>
                             )}
                         </div>
                     ))}
                 </div>
             )}

             {/* PLAYLISTS TAB */}
             {activeTab === 'Playlists' && (
                 <div className="space-y-4">
                     {isCurrentUser && (
                         <div className="flex gap-4 p-2 hover:bg-[#1a1a1a] rounded-lg">
                             <div className="w-36 aspect-video bg-gradient-to-br from-purple-900 to-black rounded-lg flex items-center justify-center border border-[#333]">
                                 <ThumbsUp size={24} className="text-white" />
                             </div>
                             <div>
                                 <h3 className="font-bold text-white text-sm">Liked Videos</h3>
                                 <p className="text-xs text-gray-400">245 videos</p>
                             </div>
                         </div>
                     )}
                     <div className="text-center text-gray-500 text-xs py-4">No public playlists.</div>
                 </div>
             )}
             
             {/* POSTS TAB */}
             {activeTab === 'Posts' && (
                 <div className="text-center text-gray-500 py-10 text-sm">
                     <Grid size={32} className="mx-auto mb-2 opacity-50" />
                     No community posts yet.
                 </div>
             )}
         </div>
      </div>
  );
};

const EmptyState = ({text}: {text: string}) => (
    <div className="flex flex-col items-center justify-center py-12 text-gray-500">
        <Film size={40} className="mb-2 opacity-20" />
        <p className="text-sm">{text}</p>
    </div>
);

export default ProfilePage;