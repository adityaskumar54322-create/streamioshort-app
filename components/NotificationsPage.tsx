import React from 'react';
import { NOTIFICATIONS } from '../constants';
import { Heart, MessageCircle, UserPlus, AtSign, Settings } from 'lucide-react';

const NotificationsPage = () => {
  return (
    <div className="min-h-screen bg-[#0f0f0f] pt-4 pb-20">
      <div className="flex items-center justify-between px-4 mb-6">
         <h1 className="text-2xl font-bold text-white">Inbox</h1>
         <button className="p-2 bg-[#1e1e1e] rounded-full text-gray-400 hover:text-white">
            <Settings size={20} />
         </button>
      </div>

      <div className="space-y-1">
         {NOTIFICATIONS.map(notif => (
            <div key={notif.id} className={`flex items-start gap-4 p-4 ${!notif.read ? 'bg-[#161616]' : 'bg-transparent'}`}>
               <div className="relative">
                  <img src={notif.userAvatar} className="w-12 h-12 rounded-full object-cover" alt="" />
                  <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-[#0f0f0f] flex items-center justify-center text-white
                     ${notif.type === 'like' ? 'bg-red-500' : 
                       notif.type === 'comment' ? 'bg-blue-500' : 
                       notif.type === 'follow' ? 'bg-[#6366f1]' : 'bg-green-500'}`
                  }>
                     {notif.type === 'like' && <Heart size={12} fill="white" />}
                     {notif.type === 'comment' && <MessageCircle size={12} fill="white" />}
                     {notif.type === 'follow' && <UserPlus size={12} />}
                     {notif.type === 'mention' && <AtSign size={12} />}
                  </div>
               </div>
               
               <div className="flex-1 min-w-0">
                  <p className="text-sm text-white leading-snug">
                     <span className="font-bold">{notif.user}</span> {notif.text}
                  </p>
                  <span className="text-xs text-gray-500 mt-1">{notif.time} ago</span>
               </div>

               {notif.thumbnail && (
                  <img src={notif.thumbnail} className="w-10 h-14 rounded-md object-cover" alt="context" />
               )}
            </div>
         ))}
      </div>
    </div>
  );
};

export default NotificationsPage;
