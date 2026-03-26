/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Component, ErrorInfo } from 'react';
import { TopNav } from './components/TopNav';
import { StreamerInfo } from './components/StreamerInfo';
import { StreamPlayer } from './components/StreamPlayer';
import { ChatBox } from './components/ChatBox';
import { StreamProvider, useStream } from './contexts/StreamContext';

class ErrorBoundary extends Component<{children: React.ReactNode}, {hasError: boolean, error: Error | null}> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#f4f5f7] font-pixel text-[#222]">
          <div className="pixel-box p-8 max-w-md text-center">
            <h1 className="text-2xl font-bold text-red-500 mb-4">SYSTEM ERROR</h1>
            <p className="mb-4">哎呀，直播间崩溃了！</p>
            <p className="text-xs text-gray-500 mb-6 break-words">{this.state.error?.message}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="pixel-btn pixel-btn-primary px-6 py-2 font-bold"
            >
              重新连接
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function AppContent() {
  const { isDarkMode, isGlitchMode } = useStream();
  
  return (
    <div className={`min-h-screen font-pixel selection:bg-[#fb7299] selection:text-white pb-10 transition-colors duration-500 ${isDarkMode ? 'dark-mode-bg' : 'bg-[#f4f5f7] text-[#222]'} ${isGlitchMode ? 'global-glitch' : ''}`}>
      <TopNav />
      
      <div className="max-w-[1400px] mx-auto p-4 flex flex-col lg:flex-row gap-4 mt-4 relative z-10">
        {/* Left Column: Stream */}
        <div className="flex-1 flex flex-col gap-4 min-w-0">
          <StreamerInfo />
          <StreamPlayer />
        </div>
        
        {/* Right Column: Chat */}
        <div className="w-full lg:w-[340px] flex-shrink-0">
          <ChatBox />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StreamProvider>
        <AppContent />
      </StreamProvider>
    </ErrorBoundary>
  );
}
