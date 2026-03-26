import React, { useState, useEffect, useRef } from 'react';
import { useStream } from '../contexts/StreamContext';
import { playSound } from '../utils/sounds';

const FAKE_USERS = ['像素小迷弟', 'B站老粉', '路过的骑士', '吃瓜群众', '打工人', '熬夜冠军', '单推人', 'DD斩首'];
const FAKE_MESSAGES = [
  '三叶草好萌！', '233333', '草', '前方高能', '这画质爱了', '爷青回', 
  '打卡', '来了来了', '下次一定', '白嫖了', '投币了', '三连求赞',
  '🍀🍀🍀', '小三叶贴贴', '这个表情好可爱'
];
const GLITCH_MESSAGES = [
  '救救我', '快逃', '不要看', '她来了', '为什么为什么为什么', '好黑', 'SYSTEM ERROR'
];

interface ChatMessage {
  id: number;
  user: string;
  text: string;
  badge?: string;
  badgeColor?: string;
  isSC?: boolean;
  scAmount?: number;
  isGlitch?: boolean;
  isUser?: boolean;
}

export function ChatBox() {
  const { customMessages, sendDanmaku, isDarkMode } = useStream();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const isSC = Math.random() > 0.95;
      const hasBadge = Math.random() > 0.5;
      const isGlitch = Math.random() > 0.9;
      
      const newMessage: ChatMessage = {
        id: Date.now() + Math.random(),
        user: isGlitch ? 'UNKNOWN' : FAKE_USERS[Math.floor(Math.random() * FAKE_USERS.length)],
        text: isGlitch 
          ? GLITCH_MESSAGES[Math.floor(Math.random() * GLITCH_MESSAGES.length)]
          : FAKE_MESSAGES[Math.floor(Math.random() * FAKE_MESSAGES.length)],
        badge: hasBadge && !isGlitch ? ['粉丝', '舰长', '提督'][Math.floor(Math.random() * 3)] : undefined,
        badgeColor: hasBadge && !isGlitch ? ['#5896de', '#fb7299', '#e17afe'][Math.floor(Math.random() * 3)] : undefined,
        isSC: isSC && !isGlitch,
        scAmount: isSC && !isGlitch ? Math.floor(Math.random() * 100) * 10 + 30 : undefined,
        isGlitch
      };

      setMessages(prev => [...prev.slice(-100), newMessage]);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Handle custom messages from context
  useEffect(() => {
    if (customMessages.length > 0) {
      const latest = customMessages[customMessages.length - 1];
      setMessages(prev => [...prev.slice(-100), latest]);
    }
  }, [customMessages]);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    sendDanmaku(inputValue);
    setInputValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (Math.random() > 0.5) playSound('type');
  };

  return (
    <div className={`pixel-box flex flex-col h-[800px] ${isDarkMode ? 'dark-mode-box' : 'bg-white'}`}>
      {/* Leaderboard / Tabs */}
      <div className={`flex border-b-2 border-[#222] ${isDarkMode ? 'bg-[#222]' : 'bg-[#f4f5f7]'}`}>
        <div className={`flex-1 py-2 text-center font-bold border-r-2 border-[#222] text-[#00a1d6] ${isDarkMode ? 'bg-[#1a1a1a]' : 'bg-white'}`}>弹幕聊天</div>
        <div className="flex-1 py-2 text-center font-bold text-gray-500 hover:text-[#00a1d6] cursor-pointer transition-colors">高能榜</div>
      </div>

      {/* System Notice */}
      <div className={`p-2 text-xs text-[#fb7299] border-b-2 border-gray-100 ${isDarkMode ? 'bg-[#3a1a24] border-[#444]' : 'bg-pink-50'}`}>
        系统提示：欢迎来到像素风直播间！请大家文明发言，共建和谐社区。
      </div>

      {/* Chat Messages */}
      <div ref={chatContainerRef} className="flex-1 overflow-y-auto p-3 text-sm leading-relaxed space-y-2">
        {messages.map((msg) => (
          <div key={msg.id} className={`${msg.isSC ? 'border-2 border-[#222] p-2 shadow-[2px_2px_0_#222] mb-3' : ''} ${msg.isUser ? 'bg-blue-50/10' : ''}`}
               style={msg.isSC ? { backgroundColor: isDarkMode ? '#4a2a0a' : '#ffead2' } : {}}>
            
            {msg.isSC && (
              <div className="flex justify-between items-center border-b-2 border-[#222] pb-1 mb-1 text-[#d85e06] font-bold">
                <span>醒目留言</span>
                <span>￥{msg.scAmount}</span>
              </div>
            )}
            
            <div className="flex items-start gap-1 flex-wrap">
              {msg.badge && (
                <span 
                  className="border-2 border-[#222] text-white text-[10px] px-1 py-0.5 leading-none"
                  style={{ backgroundColor: msg.badgeColor }}
                >
                  {msg.badge}
                </span>
              )}
              <span className={`${msg.isUser ? 'text-[#00a1d6]' : 'text-gray-500'} font-bold`}>{msg.user}:</span>
              <span className={`ml-1 ${msg.isSC ? 'text-[#d85e06] font-bold text-base' : (isDarkMode ? 'text-gray-200' : 'text-[#222]')}`}>
                {msg.isGlitch ? (
                  <span className="glitch-danmaku text-sm" data-text={msg.text}>{msg.text}</span>
                ) : (
                  msg.text
                )}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Chat Input */}
      <div className={`p-3 border-t-2 border-[#222] ${isDarkMode ? 'bg-[#222]' : 'bg-[#f4f5f7]'}`}>
        <div className="flex gap-2">
          <input 
            type="text" 
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            className={`flex-1 border-2 border-[#222] px-2 py-1 outline-none focus:border-[#00a1d6] ${isDarkMode ? 'bg-[#111] text-white' : 'bg-white'}`}
            placeholder="发个弹幕见证当下"
            maxLength={20}
          />
          <button onClick={handleSend} className="pixel-btn pixel-btn-primary px-4 font-bold">发送</button>
        </div>
        <div className="flex justify-between mt-2 text-xs text-gray-500">
          <span>{inputValue.length}/20</span>
          <span className="text-[#00a1d6] cursor-pointer hover:underline">弹幕礼仪 &gt;</span>
        </div>
      </div>
    </div>
  );
}
