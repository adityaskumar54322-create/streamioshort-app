import React from 'react';
import { Home, Compass, PlusSquare, PlaySquare, User, Tv2 } from 'lucide-react';
import { AppView } from '../types';

interface BottomNavProps {
  currentView: AppView;
  onChangeView: (view: AppView) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, onChangeView }) => {
  const NavItem = ({ view, icon, label }: { view: AppView, icon: React.ReactNode, label: string }) => {
    const isActive = currentView === view;
    return (
      <button 
        onClick={() => onChangeView(view)}
        className={`flex flex-col items-center justify-center gap-1 w-full h-full relative ${isActive ? 'text-white' : 'text-gray-400 hover:text-gray-200'}`}
      >
        {icon}
        <span className="text-[10px] font-medium">{label}</span>
      </button>
    );
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-[#0f0f0f]/95 backdrop-blur-xl border-t border-[#272727] flex items-center justify-around px-2 z-50 pb-safe">
      <NavItem view="home" icon={<Home size={24} className={currentView === 'home' ? 'fill-current' : ''} />} label="Home" />
      
      {/* Search replaced with Shorts as per request */}
      <NavItem view="shorts-player" icon={<Tv2 size={24} className={currentView === 'shorts-player' ? 'fill-current' : ''} />} label="Shorts" />
      
      {/* Central Upload Button - Made Smaller */}
      <div className="relative -top-1">
        <button 
          onClick={() => onChangeView('upload')}
          className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-white/10"
        >
          <PlusSquare size={20} className="text-black fill-black" />
        </button>
      </div>

      {/* Notifications replaced with Subscriptions as per request */}
      <NavItem view="subscriptions" icon={<PlaySquare size={24} className={currentView === 'subscriptions' ? 'fill-current' : ''} />} label="Subscriptions" />
      
      <NavItem view="profile" icon={<User size={24} className={currentView === 'profile' ? 'fill-current' : ''} />} label="You" />
    </div>
  );
};

export default BottomNav;