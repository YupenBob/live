import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, Maximize, Settings, Gift, Smile, Frown, Zap, Ghost, User, Moon, Sun } from 'lucide-react';
import { CloverVTuber } from './CloverVTuber';
import { useStream } from '../contexts/StreamContext';

const DANMAKU_POOL = [
  '三叶草好萌！', '小三叶贴贴', '草', '好耶！', '像素风太棒了', '爷青回', 
  'AWSL', '打卡', '第一！', '主播好强', '这画质，绝了', '梦回90年代',
  '哈哈哈哈哈哈', '🍀🍀🍀🍀', '太真实了', '神仙画质'
];

const GLITCH_POOL = [
  'D O  N O T  L O O K', '救救我', '后面有人', '快逃', '乱码乱码乱码', 
  '0101010101', 'SYSTEM ERROR', '她看着你', '不要回头', '为什么不理我',
  '永远在一起', '好痛苦好痛苦好痛苦'
];

interface Danmaku {
  id: number;
  text: string;
  top: number;
  duration: number;
  isGlitch?: boolean;
  isUser?: boolean;
}

export function StreamPlayer() {
  const { expression, setExpression, isDarkMode, toggleDarkMode, customDanmakus, sendGift } = useStream();
  const [danmakus, setDanmakus] = useState<Danmaku[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle auto-generated danmakus
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.3) {
        const isGlitch = expression === 'glitch' || Math.random() > 0.95;
        const text = isGlitch 
          ? GLITCH_POOL[Math.floor(Math.random() * GLITCH_POOL.length)]
          : DANMAKU_POOL[Math.floor(Math.random() * DANMAKU_POOL.length)];
          
        const newDanmaku: Danmaku = {
          id: Date.now() + Math.random(),
          text,
          top: Math.random() * 80, // 0-80% of height
          duration: (isGlitch ? 3 : 5) + Math.random() * 5,
          isGlitch
        };
        setDanmakus(prev => [...prev.slice(-30), newDanmaku]);
      }
    }, 500);
    return () => clearInterval(interval);
  }, [expression]);

  // Handle custom danmakus from input/gifts
  useEffect(() => {
    if (customDanmakus.length > 0) {
      const latest = customDanmakus[customDanmakus.length - 1];
      const newDanmaku: Danmaku = {
        id: latest.id,
        text: latest.text,
        top: Math.random() * 80,
        duration: 6,
        isUser: true
      };
      setDanmakus(prev => [...prev.slice(-30), newDanmaku]);
    }
  }, [customDanmakus]);

  return (
    <div className={`pixel-box flex flex-col overflow-hidden ${isDarkMode ? 'dark-mode-box' : 'bg-black'}`}>
      {/* Video Area */}
      <div ref={containerRef} className="relative w-full aspect-video bg-[#1a1a1a] overflow-hidden flex items-end justify-center">
        {/* Room/Game Background (CSS Pattern) */}
        <div className={`absolute inset-0 w-full h-full transition-colors duration-500 ${isDarkMode ? 'bg-[#0f172a]' : 'bg-[#1e293b]'}`}>
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundSize: '64px 64px', backgroundPosition: '0 0, 32px 32px' }}></div>
        </div>
        
        {/* Room Grid Overlay */}
        <div className={`absolute inset-0 transition-opacity duration-500 ${isDarkMode ? 'bg-[#111] opacity-40' : 'bg-[#34495e] opacity-20'}`} style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        
        {/* VTuber Clover */}
        <div className="relative z-10 w-full h-full flex items-end justify-center pb-4">
          <CloverVTuber expression={expression} />
        </div>
        
        {/* Scanlines / CRT Effect */}
        <div className={`absolute inset-0 pointer-events-none z-20 transition-opacity duration-500 ${isDarkMode ? 'opacity-100' : 'opacity-70'}`}
             style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)' }}>
        </div>

        {/* Live Badge */}
        <div className="absolute top-4 left-4 z-30 flex items-center gap-2 bg-red-600 text-white px-2 py-1 rounded-sm font-bold text-xs animate-pulse">
          <div className="w-2 h-2 bg-white rounded-full"></div>
          LIVE
        </div>

        {/* Danmaku Layer */}
        {danmakus.map(d => (
          <div 
            key={d.id}
            className={`danmaku-item ${d.isUser ? 'border-2 border-[#fb7299] bg-black/50 px-2 py-1' : ''}`}
            style={{ 
              top: `${d.top}%`, 
              animationDuration: `${d.duration}s`,
              zIndex: d.isGlitch ? 50 : 10,
              color: d.isUser ? '#fb7299' : 'white'
            }}
          >
            {d.isGlitch ? (
              <span className="glitch-danmaku" data-text={d.text}>{d.text}</span>
            ) : (
              d.text
            )}
          </div>
        ))}

        {/* Expression Quick Controls (Overlay) */}
        <div className="absolute bottom-4 left-4 flex gap-2 z-20 opacity-0 hover:opacity-100 transition-opacity">
          <button onClick={() => setExpression('idle')} className={`p-2 pixel-box ${expression === 'idle' ? 'bg-[#00a1d6] text-white' : 'bg-white text-black'}`}><User size={16}/></button>
          <button onClick={() => setExpression('happy')} className={`p-2 pixel-box ${expression === 'happy' ? 'bg-[#fb7299] text-white' : 'bg-white text-black'}`}><Smile size={16}/></button>
          <button onClick={() => setExpression('angry')} className={`p-2 pixel-box ${expression === 'angry' ? 'bg-red-500 text-white' : 'bg-white text-black'}`}><Frown size={16}/></button>
          <button onClick={() => setExpression('surprised')} className={`p-2 pixel-box ${expression === 'surprised' ? 'bg-yellow-400 text-white' : 'bg-white text-black'}`}><Zap size={16}/></button>
          <button onClick={() => setExpression('glitch')} className={`p-2 pixel-box ${expression === 'glitch' ? 'bg-purple-600 text-white' : 'bg-white text-black'}`}><Ghost size={16}/></button>
        </div>
      </div>

      {/* Player Controls */}
      <div className={`h-12 border-t-2 border-[#222] flex items-center px-4 justify-between select-none ${isDarkMode ? 'dark-mode-box-inner' : 'bg-white'}`}>
        <div className="flex items-center gap-4">
          <Play size={20} className="cursor-pointer hover:text-[#00a1d6]" />
          <Volume2 size={20} className="cursor-pointer hover:text-[#00a1d6]" />
          <span className="font-vt323 text-xl">00:00 / LIVE</span>
        </div>
        
        <div className="flex items-center gap-4">
          <button onClick={toggleDarkMode} className="p-1 hover:text-[#00a1d6] transition-colors" title="关灯/开灯">
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <div className={`flex items-center gap-2 border-2 border-[#222] px-2 py-1 cursor-pointer ${isDarkMode ? 'bg-[#333] hover:bg-[#444]' : 'bg-gray-100 hover:bg-gray-200'}`}>
            <span className="text-sm font-bold">表情预设</span>
            <Settings size={16} />
          </div>
          <Maximize size={20} className="cursor-pointer hover:text-[#00a1d6]" />
        </div>
      </div>
      
      {/* Gift Bar (Below Player) */}
      <div className={`h-16 border-t-2 border-[#222] flex items-center px-4 gap-4 overflow-x-auto ${isDarkMode ? 'dark-mode-box-inner' : 'bg-[#f4f5f7]'}`}>
        <div className={`flex items-center gap-2 border-2 border-[#222] px-3 py-1 cursor-pointer ${isDarkMode ? 'bg-[#333] hover:bg-[#444]' : 'bg-white hover:bg-pink-50'}`}>
          <Gift size={20} className="text-[#fb7299]" />
          <span className="font-bold text-sm">赠送礼物</span>
        </div>
        {/* Fake Gifts */}
        {[
          { name: '辣条', price: 1 },
          { name: '小电视', price: 100 },
          { name: 'B珂马', price: 50 },
          { name: '冰阔落', price: 5 },
          { name: '喵娘', price: 520 }
        ].map((gift, i) => (
          <div 
            key={i} 
            onClick={() => sendGift(gift.name, gift.price)}
            className="flex flex-col items-center justify-center border-2 border-transparent hover:border-[#fb7299] p-1 cursor-pointer transition-colors"
          >
            <div className={`w-8 h-8 border-2 border-[#222] flex items-center justify-center text-xs ${isDarkMode ? 'bg-[#444]' : 'bg-gray-200'}`}>🎁</div>
            <span className="text-xs mt-1">{gift.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
