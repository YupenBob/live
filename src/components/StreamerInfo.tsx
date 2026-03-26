import React from 'react';
import { Users, Star, Share2, Heart } from 'lucide-react';

export function StreamerInfo() {
  return (
    <div className="pixel-box p-4 flex items-start justify-between bg-white">
      <div className="flex gap-4">
        <div className="w-20 h-20 border-2 border-[#222] bg-[#fb7299] flex items-center justify-center shadow-[2px_2px_0_#222] overflow-hidden">
          <img 
            src="https://storage.googleapis.com/m-infra.appspot.com/public/res/clover_avatar_placeholder.png" 
            alt="Clover Avatar" 
            className="w-full h-full object-cover" 
            style={{ imageRendering: 'pixelated' }} 
            onError={(e) => {
              // Fallback to a generated pixel-like avatar if the link fails
              (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/clover/80/80';
            }}
            referrerPolicy="no-referrer" 
          />
        </div>
        <div className="flex flex-col justify-between py-1">
          <h1 className="text-2xl font-bold">【Clover】三叶草的像素直播间 🍀</h1>
          <div className="text-sm text-gray-600 flex items-center gap-4">
            <span className="font-bold text-[#fb7299]">主播：小三叶 (Clover)</span>
            <span>房间号：777777</span>
            <span className="flex items-center gap-1"><Users size={14}/> 人气：3,141,592</span>
          </div>
          <div className="flex gap-2 text-xs">
            <span className="border-2 border-[#222] px-2 py-0.5 bg-[#e8f5e9] text-[#2e7d32]">虚拟主播</span>
            <span className="border-2 border-[#222] px-2 py-0.5 bg-[#fff3e0] text-[#ef6c00]">杂谈</span>
            <span className="border-2 border-[#222] px-2 py-0.5 bg-[#fce4ec] text-[#c2185b]">三叶草</span>
          </div>
        </div>
      </div>
      
      <div className="flex flex-col gap-2 items-end">
        <button className="pixel-btn pixel-btn-pink px-6 py-2 flex items-center gap-2 font-bold text-lg">
          <Heart size={18} className="fill-current" />
          关注 77.7万
        </button>
        <div className="flex gap-2">
          <button className="pixel-btn bg-white px-3 py-1 flex items-center gap-1 text-sm">
            <Star size={14} /> 订阅
          </button>
          <button className="pixel-btn bg-white px-3 py-1 flex items-center gap-1 text-sm">
            <Share2 size={14} /> 分享
          </button>
        </div>
      </div>
    </div>
  );
}
