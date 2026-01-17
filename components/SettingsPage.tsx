import React from 'react';
import { ArrowLeft, User, Bell, Lock, History, Download, Moon, HelpCircle, LogOut, Trash2, Smartphone, Shield } from 'lucide-react';

interface SettingsPageProps {
  onBack: () => void;
  onLogout: () => void;
}

const SettingsSection = ({ title, children }: { title?: string, children?: React.ReactNode }) => (
  <div className="mb-6 border-b border-[#272727] pb-2 last:border-0">
    {title && <h3 className="px-4 text-[#06b6d4] font-bold text-sm mb-2 uppercase tracking-wide">{title}</h3>}
    <div>{children}</div>
  </div>
);

const SettingsItem = ({ icon, label, subtext, action, color = "text-white" }: { icon: React.ReactNode, label: string, subtext?: string, action?: () => void, color?: string }) => (
  <button 
    onClick={action}
    className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#1e1e1e] transition-colors"
  >
    <div className="flex items-center gap-4">
      <div className="text-gray-400">{icon}</div>
      <div className="text-left">
        <div className={`text-base font-medium ${color}`}>{label}</div>
        {subtext && <div className="text-xs text-gray-500">{subtext}</div>}
      </div>
    </div>
  </button>
);

const SettingsPage: React.FC<SettingsPageProps> = ({ onBack, onLogout }) => {
  return (
    <div className="min-h-screen bg-[#0f0f0f] pb-safe text-white">
      {/* Header */}
      <div className="sticky top-0 bg-[#0f0f0f]/95 backdrop-blur-md z-50 border-b border-[#272727] px-4 h-14 flex items-center gap-4">
        <button onClick={onBack} className="p-2 -ml-2 hover:bg-[#272727] rounded-full">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Settings</h1>
      </div>

      <div className="py-4">
        <SettingsSection title="Account">
          <SettingsItem 
            icon={<User size={22} />} 
            label="Your channel" 
            subtext="Manage your presence"
          />
          <SettingsItem 
            icon={<Shield size={22} />} 
            label="Google Account" 
            subtext="Security and privacy"
          />
        </SettingsSection>

        <SettingsSection title="Preferences">
          <SettingsItem 
            icon={<Moon size={22} />} 
            label="Appearance" 
            subtext="Dark theme" 
          />
          <SettingsItem 
            icon={<Bell size={22} />} 
            label="Notifications" 
            subtext="Mobile, email" 
          />
          <SettingsItem 
            icon={<Download size={22} />} 
            label="Downloads" 
            subtext="Manage storage" 
          />
        </SettingsSection>

        <SettingsSection title="History & Privacy">
          <SettingsItem 
            icon={<History size={22} />} 
            label="Manage all history" 
          />
          <SettingsItem 
            icon={<Lock size={22} />} 
            label="Privacy" 
            subtext="Playlists and subscriptions" 
          />
           <SettingsItem 
            icon={<Trash2 size={22} />} 
            label="Clear search history" 
            action={() => alert("Search history cleared")}
          />
        </SettingsSection>

        <SettingsSection>
           <SettingsItem 
            icon={<HelpCircle size={22} />} 
            label="Help & Feedback" 
          />
           <SettingsItem 
            icon={<LogOut size={22} className="text-red-500" />} 
            label="Sign out" 
            color="text-red-500"
            action={onLogout}
          />
        </SettingsSection>
        
        <div className="px-4 py-4 text-center text-xs text-gray-600">
           StreamioShort v1.0.0 • Copyright 2024
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;