import React from 'react';
import { Search, Bell, Zap } from 'lucide-react';

interface NavbarProps {
  onSearchClick: () => void;
  onNotificationClick: () => void;
  onProfileClick: () => void;
  notificationCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ onSearchClick, onNotificationClick, notificationCount }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-14 bg-[#0f0f0f]/95 backdrop-blur-md flex items-center justify-between px-4 z-50 border-b border-[#272727]">
      {/* Brand Logo (Left) */}
      <div className="flex items-center gap-2 shrink-0 cursor-pointer" onClick={() => window.location.reload()}>
        <div className="w-8 h-8 bg-gradient-to-tr from-[#6366f1] to-[#06b6d4] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
           <Zap size={20} className="text-white fill-white" />
        </div>
        <span className="text-white font-bold text-lg tracking-tight">
          Streamio<span className="text-[#06b6d4]">Short</span>
        </span>
      </div>

      {/* Right Icons: Search, Bell (Profile Removed) */}
      <div className="flex items-center gap-1 sm:gap-4 shrink-0">
        <button 
          onClick={onSearchClick}
          className="w-10 h-10 flex items-center justify-center text-white hover:bg-[#272727] rounded-full transition-colors"
        >
           <Search size={22} />
        </button>

        <button 
          onClick={onNotificationClick}
          className="w-10 h-10 flex items-center justify-center text-white hover:bg-[#272727] rounded-full transition-colors relative"
        >
          <Bell size={22} />
          {notificationCount > 0 && (
            <div className="absolute top-1 right-1 w-4 h-4 bg-[#ef4444] rounded-full text-[10px] font-bold flex items-center justify-center text-white border-2 border-[#0f0f0f]">
              {notificationCount}
            </div>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;