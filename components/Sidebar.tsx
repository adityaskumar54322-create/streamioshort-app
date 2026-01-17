import React from 'react';
import { Home, Compass, Tv2, History, Film, Clock, ThumbsUp, Gamepad2, Flame, Music2, Trophy } from 'lucide-react';
import { SidebarItem } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onNavigate: (view: 'home' | 'shorts' | 'history') => void;
  currentView: string;
}

const MAIN_ITEMS: SidebarItem[] = [
  { icon: <Home size={22} />, label: "Home", isActive: true },
  { icon: <Tv2 size={22} />, label: "Shorts" },
  { icon: <Compass size={22} />, label: "Subscriptions" },
];

const SECONDARY_ITEMS: SidebarItem[] = [
  { icon: <History size={22} />, label: "History" },
  { icon: <Film size={22} />, label: "Your videos" },
  { icon: <Clock size={22} />, label: "Watch later" },
  { icon: <ThumbsUp size={22} />, label: "Liked videos" },
];

const EXPLORE_ITEMS: SidebarItem[] = [
  { icon: <Flame size={22} />, label: "Trending" },
  { icon: <Music2 size={22} />, label: "Music" },
  { icon: <Gamepad2 size={22} />, label: "Gaming" },
  { icon: <Trophy size={22} />, label: "Sports" },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onNavigate, currentView }) => {

  const handleItemClick = (label: string) => {
    if (label === "Home") onNavigate('home');
    if (label === "Shorts") onNavigate('shorts');
    if (label === "History") onNavigate('history');
  };

  const isItemActive = (label: string) => {
    if (label === "Home" && currentView === 'home') return true;
    if (label === "Shorts" && currentView === 'shorts') return true;
    if (label === "History" && currentView === 'history') return true;
    return false;
  };

  if (!isOpen) {
    return (
      <aside className="fixed left-0 top-14 bottom-0 w-[72px] bg-[#0f0f0f] hidden md:flex flex-col items-center py-2 z-40">
        {MAIN_ITEMS.map((item, idx) => (
          <div 
            key={idx} 
            onClick={() => handleItemClick(item.label)}
            className={`flex flex-col items-center justify-center py-4 w-full rounded-lg cursor-pointer mb-1 gap-1 ${isItemActive(item.label) ? 'bg-[#272727]' : 'hover:bg-[#272727]'}`}
          >
            <span className="text-white">{item.icon}</span>
            <span className="text-[10px] text-white">{item.label}</span>
          </div>
        ))}
        <div 
            onClick={() => handleItemClick("History")}
            className="flex flex-col items-center justify-center py-4 w-full hover:bg-[#272727] rounded-lg cursor-pointer mb-1 gap-1"
        >
            <span className="text-white"><History size={22} /></span>
            <span className="text-[10px] text-white">You</span>
        </div>
      </aside>
    );
  }

  return (
    <aside className="fixed left-0 top-14 bottom-0 w-60 bg-[#0f0f0f] overflow-y-auto z-40 pb-4 custom-scrollbar">
      <div className="px-3 py-2">
        {MAIN_ITEMS.map((item, idx) => (
          <div 
            key={idx} 
            onClick={() => handleItemClick(item.label)}
            className={`flex items-center gap-5 px-3 py-2.5 rounded-lg cursor-pointer ${isItemActive(item.label) ? 'bg-[#272727]' : 'hover:bg-[#272727]'}`}
          >
            <span className="text-white">{item.icon}</span>
            <span className="text-white text-sm font-medium">{item.label}</span>
          </div>
        ))}
      </div>
      <div className="my-2 border-t border-[#303030]" />
      
      <div className="px-3 py-2">
        <h3 className="px-3 py-1 text-base font-bold text-white mb-1 flex items-center gap-1">You <span className="text-xs font-normal text-gray-400">›</span></h3>
        {SECONDARY_ITEMS.map((item, idx) => (
          <div 
            key={idx} 
            onClick={() => handleItemClick(item.label)}
            className={`flex items-center gap-5 px-3 py-2.5 rounded-lg cursor-pointer ${isItemActive(item.label) ? 'bg-[#272727]' : 'hover:bg-[#272727]'}`}
          >
            <span className="text-white">{item.icon}</span>
            <span className="text-white text-sm font-medium">{item.label}</span>
          </div>
        ))}
      </div>
      <div className="my-2 border-t border-[#303030]" />

      <div className="px-3 py-2">
        <h3 className="px-3 py-1 text-base font-bold text-white mb-1">Explore</h3>
        {EXPLORE_ITEMS.map((item, idx) => (
          <div key={idx} className="flex items-center gap-5 px-3 py-2.5 rounded-lg cursor-pointer hover:bg-[#272727]">
            <span className="text-white">{item.icon}</span>
            <span className="text-white text-sm font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;