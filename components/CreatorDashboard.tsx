import React from 'react';
import { BarChart2, DollarSign, Eye, Clock, TrendingUp, Video, Users, PlaySquare, AlertCircle, Zap } from 'lucide-react';

const CreatorDashboard = () => {
  
  const ProgressCard = ({ icon, label, current, target, color }: any) => {
    const percentage = Math.min((current / target) * 100, 100);
    return (
        <div className="mb-4 last:mb-0">
            <div className="flex justify-between items-center mb-1">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                    {icon}
                    <span>{label}</span>
                </div>
                <span className="text-xs font-bold text-white">{current.toLocaleString()} / {target.toLocaleString()}</span>
            </div>
            <div className="w-full h-2 bg-[#0f0f0f] rounded-full overflow-hidden">
                <div 
                    className={`h-full rounded-full transition-all duration-1000 ${color}`} 
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
  };

  const StatBox = ({ label, value, subtext }: any) => (
      <div className="bg-[#272727] p-3 rounded-lg text-center border border-[#333]">
          <div className="text-xl font-bold text-white">{value}</div>
          <div className="text-[10px] text-gray-400 uppercase tracking-wider">{label}</div>
          {subtext && <div className="text-[9px] text-green-400 mt-1">{subtext}</div>}
      </div>
  );

  return (
    <div className="min-h-screen bg-[#0f0f0f] pt-4 pb-20 px-4">
       <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Studio Analytics</h1>
          <div className="flex items-center gap-2 text-xs text-gray-400">
             <span>Last 28 Days</span>
          </div>
       </div>

       {/* 1. MONETIZATION TRACKER */}
       <div className="bg-[#1e1e1e] rounded-xl border border-[#333] p-5 mb-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <DollarSign className="text-yellow-500" size={20} /> Monetization Eligibility
              </h2>
              <span className="text-xs bg-yellow-500/10 text-yellow-500 px-2 py-1 rounded font-medium">In Progress</span>
          </div>
          
          <div className="space-y-6">
              {/* Subscribers */}
              <ProgressCard 
                  icon={<Users size={16} />}
                  label="Subscribers"
                  current={999}
                  target={1000}
                  color="bg-blue-500"
              />
              
              <div className="text-xs text-gray-500 text-center my-2 font-medium">AND ONE OF THE FOLLOWING</div>

              {/* Watch Time */}
              <ProgressCard 
                  icon={<Clock size={16} />}
                  label="Public Watch Hours (Long Video)"
                  current={2150}
                  target={3000}
                  color="bg-green-500"
              />

              {/* Shorts Views */}
              <ProgressCard 
                  icon={<PlaySquare size={16} />}
                  label="Shorts Views (90 Lakhs)"
                  current={4500000}
                  target={9000000} // 90 Lakh
                  color="bg-red-500"
              />
          </div>
       </div>

       {/* 2. TOP PERFORMING VIDEO */}
       <div className="bg-[#1e1e1e] rounded-xl border border-[#333] p-4 mb-6">
          <h3 className="text-white font-bold mb-3 flex items-center gap-2">
              <Zap size={18} className="text-[#06b6d4]" /> Top Performing Video
          </h3>
          <div className="flex gap-4 items-start">
             <div className="w-36 aspect-video bg-gray-800 rounded-lg overflow-hidden shrink-0 relative">
                <img src="https://picsum.photos/seed/cyberpunk/600/400" className="w-full h-full object-cover" alt="" />
                <div className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] px-1 rounded">12:05</div>
             </div>
             <div className="flex-1 min-w-0">
                <h4 className="text-white font-medium text-sm line-clamp-2 mb-2">Cyberpunk 2077 - Ultra Graphics Gameplay 4K</h4>
                
                <div className="grid grid-cols-2 gap-2">
                    <div className="bg-[#161616] p-1.5 rounded border border-[#333]">
                        <div className="text-[10px] text-gray-400">Views</div>
                        <div className="text-sm font-bold text-white">2.5M</div>
                    </div>
                    <div className="bg-[#161616] p-1.5 rounded border border-[#333]">
                        <div className="text-[10px] text-gray-400">Avg. View %</div>
                        <div className="text-sm font-bold text-white">62.5%</div>
                    </div>
                </div>
             </div>
          </div>
       </div>

       {/* 3. REACH (Impressions vs Views) */}
       <div className="bg-[#1e1e1e] rounded-xl border border-[#333] p-5 mb-6">
           <h3 className="text-white font-bold mb-4">Content Reach (Funnel)</h3>
           
           <div className="relative flex flex-col gap-1">
               {/* Funnel Visual */}
               <div className="w-full bg-[#272727] p-3 rounded-t-lg border-b border-[#333] flex justify-between items-center relative overflow-hidden">
                   <div className="z-10">
                       <div className="text-gray-400 text-xs uppercase font-bold">Impressions</div>
                       <div className="text-sm text-gray-500">(People who saw thumbnail)</div>
                   </div>
                   <div className="text-xl font-bold text-white z-10">850.5K</div>
                   <div className="absolute left-0 top-0 bottom-0 bg-[#06b6d4]/10 w-full"></div>
               </div>

               <div className="flex justify-center">
                   <div className="bg-[#0f0f0f] border border-[#333] px-3 py-1 rounded-full text-[10px] text-[#06b6d4] font-bold -my-3 z-20 flex items-center gap-1">
                       <TrendingUp size={10} /> 8.5% Click-Through Rate
                   </div>
               </div>

               <div className="w-[80%] mx-auto bg-[#272727] p-3 rounded-b-lg flex justify-between items-center relative overflow-hidden">
                    <div className="z-10">
                       <div className="text-gray-400 text-xs uppercase font-bold">Views</div>
                       <div className="text-sm text-gray-500">(People who watched)</div>
                   </div>
                   <div className="text-xl font-bold text-white z-10">72.2K</div>
                   <div className="absolute left-0 top-0 bottom-0 bg-[#06b6d4]/20 w-full"></div>
               </div>
           </div>
       </div>

       {/* 4. OVERALL STATS */}
       <div className="grid grid-cols-2 gap-3 mb-6">
          <StatBox label="Realtime Views" value="4,203" subtext="Last 48 hours" />
          <StatBox label="New Subs" value="+128" subtext="Last 28 days" />
       </div>
    </div>
  );
};

export default CreatorDashboard;