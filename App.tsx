import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import ShortsPlayer from './components/ShortsPlayer';
import SearchPage from './components/SearchPage';
import UploadPage, { CameraMode } from './components/UploadPage';
import UploadModal from './components/UploadModal';
import NotificationsPage from './components/NotificationsPage';
import ProfilePage from './components/ProfilePage';
import SettingsPage from './components/SettingsPage';
import StoriesShelf from './components/StoriesShelf';
import ShortsShelf from './components/ShortsShelf';
import VideoCard from './components/VideoCard';
import StoryViewer from './components/StoryViewer';
import AuthModal from './components/AuthModal';
import WatchPage from './components/WatchPage';
import CreatorDashboard from './components/CreatorDashboard';
import CategoryPills from './components/CategoryPills';
import Sidebar from './components/Sidebar';

import { AppView, Story, Video, UserProfile } from './types';
import { INITIAL_VIDEOS, INITIAL_STORIES, CURRENT_USER } from './constants';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  // Data State
  const [myVideos, setMyVideos] = useState<Video[]>(INITIAL_VIDEOS); // Use all initial videos for demo
  const [downloadedVideos, setDownloadedVideos] = useState<Video[]>([]);
  
  // Upload Logic
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [cameraMode, setCameraMode] = useState<CameraMode | null>(null);

  // Profile Logic
  const [profileUser, setProfileUser] = useState<UserProfile>(CURRENT_USER);

  useEffect(() => {
    setTimeout(() => setShowAuth(true), 1500);
  }, []);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setShowAuth(false);
  };

  const handleStoryNext = () => {
    if (!activeStory) return;
    const idx = INITIAL_STORIES.findIndex(s => s.id === activeStory.id);
    if (idx < INITIAL_STORIES.length - 1) setActiveStory(INITIAL_STORIES[idx + 1]);
    else setActiveStory(null);
  };

  const handleVideoClick = (video: Video) => {
    if (video.type === 'short') {
        setCurrentView('shorts-player');
    } else {
        setCurrentVideo(video);
        setCurrentView('watch');
    }
  };

  const handleDownloadVideo = (video: Video) => {
    if (!downloadedVideos.find(v => v.id === video.id)) {
      setDownloadedVideos(prev => [video, ...prev]);
      alert("Video saved to Downloads!");
    } else {
      alert("Video already downloaded.");
    }
  };

  const handleDeleteVideo = (videoId: string) => {
    if(confirm("Are you sure you want to delete this video?")) {
      setMyVideos(prev => prev.filter(v => v.id !== videoId));
    }
  }

  const handleUpdateVideo = (updatedVideo: Video) => {
    setMyVideos(prev => prev.map(v => v.id === updatedVideo.id ? updatedVideo : v));
    alert("Changes saved!");
  }

  const handleChannelClick = (channelName: string, channelAvatar: string) => {
    if (channelName === CURRENT_USER.username) {
      setProfileUser(CURRENT_USER);
    } else {
      setProfileUser({
        id: 'temp-' + channelName,
        username: channelName,
        handle: '@' + channelName.replace(/\s+/g, '').toLowerCase(),
        avatar: channelAvatar,
        followers: '1.2M', 
        following: '0',
        bio: `Official channel of ${channelName}. Creating amazing content for the StreamioShort community.`,
        coverImage: `https://picsum.photos/seed/${channelName}/800/300`
      });
    }
    setCurrentView('profile');
  };

  const renderView = () => {
    switch(currentView) {
      case 'home':
        const shortsContent = INITIAL_VIDEOS.filter(v => v.type === 'short');
        const longContent = INITIAL_VIDEOS.filter(v => v.type !== 'short');

        return (
          <div className="pt-14 pb-20 min-h-screen bg-[#0f0f0f]">
            <Sidebar 
               isOpen={sidebarOpen} 
               onNavigate={(v) => {
                 if (v === 'shorts') setCurrentView('shorts-player');
                 else setCurrentView('home');
                 setSidebarOpen(false);
               }} 
               currentView={currentView}
            />
            
            <CategoryPills selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
            
            <StoriesShelf 
              stories={INITIAL_STORIES} 
              onStoryClick={setActiveStory} 
              onCreateStory={() => setCameraMode('story')}
            />
            
            <div className="px-4 md:pl-20 transition-all duration-300">
               <ShortsShelf shorts={shortsContent} onShortClick={(s) => setCurrentView('shorts-player')} />
               
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-y-8 gap-x-4 mt-6">
                  {longContent.map(video => (
                    <VideoCard 
                      key={video.id} 
                      video={video} 
                      onClick={() => handleVideoClick(video)}
                      onChannelClick={(e) => {
                        e?.stopPropagation();
                        handleChannelClick(video.channelName, video.channelAvatar);
                      }}
                    />
                  ))}
               </div>
            </div>
          </div>
        );
      
      case 'shorts-player':
        return <ShortsPlayer shorts={INITIAL_VIDEOS} onChannelClick={handleChannelClick} />;
      
      case 'search': 
        return <SearchPage />;

      case 'notifications':
        return <NotificationsPage />;
      
      case 'profile':
        return (
          <ProfilePage 
             user={profileUser} 
             isCurrentUser={profileUser.id === CURRENT_USER.id} 
             isLoggedIn={isLoggedIn}
             onLoginClick={() => setShowAuth(true)}
             onOpenSettings={() => setCurrentView('settings')} 
             onVideoClick={handleVideoClick}
             myVideos={myVideos}
             downloadedVideos={downloadedVideos}
             onDeleteVideo={handleDeleteVideo}
             onAnalyticsClick={() => setCurrentView('dashboard')}
             onUpdateVideo={handleUpdateVideo}
          />
        );
      
      case 'settings':
        return <SettingsPage onBack={() => setCurrentView('profile')} onLogout={() => { setIsLoggedIn(false); setShowAuth(true); }} />;

      case 'watch':
        return currentVideo ? (
           <div className="pt-14 pb-20 min-h-screen bg-[#0f0f0f]">
             <WatchPage 
                video={currentVideo} 
                onVideoClick={handleVideoClick} 
                onChannelClick={handleChannelClick} 
                onDownload={handleDownloadVideo}
             />
           </div>
        ) : null;
      
      case 'subscriptions':
        return (
          <div className="pt-14 pb-20 min-h-screen bg-[#0f0f0f] flex items-center justify-center text-gray-500">
             Subscriptions View (Coming Soon)
          </div>
        );

      case 'dashboard':
        return <CreatorDashboard />;

      default:
        return null;
    }
  };

  return (
    <div className="bg-[#0f0f0f] text-white min-h-screen font-sans selection:bg-[#06b6d4] selection:text-white">
      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuth && !isLoggedIn} 
        onClose={() => setShowAuth(false)} 
        onLoginSuccess={handleLoginSuccess} 
      />

      {/* Upload Modal (Menu) */}
      <UploadModal 
        isOpen={showUploadModal} 
        onClose={() => setShowUploadModal(false)}
        onUpload={(title) => {
           // Mock Upload
           const newVideo: Video = {
             id: `new-${Date.now()}`,
             title: title,
             thumbnail: 'https://picsum.photos/seed/new/1280/720',
             channelName: CURRENT_USER.username,
             channelAvatar: CURRENT_USER.avatar,
             views: '0',
             likes: '0',
             postedAt: 'Just now',
             duration: '0:00',
             type: 'video'
           };
           setMyVideos([newVideo, ...myVideos]);
           setShowUploadModal(false);
           alert("Video uploaded successfully!");
        }}
        onModeSelect={(mode) => {
           setCameraMode(mode);
           setShowUploadModal(false);
        }}
      />

      {/* Camera View (Fullscreen Overlay) */}
      {cameraMode && (
        <UploadPage 
           initialMode={cameraMode} 
           onClose={() => setCameraMode(null)} 
        />
      )}

      {/* Story Viewer Overlay */}
      {activeStory && (
        <StoryViewer 
          story={activeStory} 
          onClose={() => setActiveStory(null)} 
          onNext={handleStoryNext} 
        />
      )}

      {/* Navigation Bars */}
      {currentView !== 'shorts-player' && !cameraMode && (
         <Navbar 
            notificationCount={3} 
            onSearchClick={() => setCurrentView('home')} 
            onNotificationClick={() => setCurrentView('notifications')}
            onProfileClick={() => handleChannelClick(CURRENT_USER.username, CURRENT_USER.avatar)}
         />
      )}

      {/* Main Content */}
      {renderView()}

      {/* Bottom Navigation */}
      {!cameraMode && currentView !== 'watch' && (
        <BottomNav 
          currentView={currentView} 
          onChangeView={(view) => {
            if (view === 'upload') {
               setShowUploadModal(true);
            } else {
               setCurrentView(view);
            }
          }} 
        />
      )}
    </div>
  );
}