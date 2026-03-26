import React from 'react';
import { Search, Tv, Bell, User, MessageSquare } from 'lucide-react';

export function TopNav() {
  return (
    <div className="bg-white border-b-2 border-[#222] h-14 flex items-center px-6 justify-between sticky top-0 z-50 shadow-[0_2px_0_#222]">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-[#fb7299] font-bold text-xl tracking-wider">
          <Tv size={24} strokeWidth={3} />
          <span>BILIBILI LIVE</span>
        </div>
        <div className="hidden md:flex gap-4 text-sm font-bold text-gray-600">
          <span className="hover:text-[#00a1d6] cursor-pointer">首页</span>
          <span className="hover:text-[#00a1d6] cursor-pointer">直播</span>
          <span className="hover:text-[#00a1d6] cursor-pointer">游戏中心</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center pixel-box px-2 py-1 h-8 w-64 bg-[#f4f5f7] shadow-none">
          <input 
            type="text" 
            placeholder="搜索直播间/主播" 
            className="bg-transparent outline-none flex-1 text-sm"
          />
          <Search size={16} className="text-gray-500" />
        </div>
        
        <div className="flex items-center gap-4 ml-4">
          <div className="w-8 h-8 rounded-full border-2 border-[#222] bg-gray-200 overflow-hidden flex items-center justify-center">
            <User size={20} />
          </div>
          <Bell size={20} className="text-gray-600 cursor-pointer hover:text-[#fb7299]" />
          <MessageSquare size={20} className="text-gray-600 cursor-pointer hover:text-[#fb7299]" />
        </div>
      </div>
    </div>
  );
}
