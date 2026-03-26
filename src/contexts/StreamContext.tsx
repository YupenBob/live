import React, { createContext, useContext, useState, useCallback } from 'react';
import { playSound } from '../utils/sounds';

export type Expression = 'idle' | 'happy' | 'angry' | 'surprised' | 'glitch';

interface StreamContextType {
  expression: Expression;
  setExpression: (exp: Expression) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  isGlitchMode: boolean;
  toggleGlitchMode: () => void;
  customDanmakus: any[];
  sendDanmaku: (text: string) => void;
  customMessages: any[];
  sendGift: (giftName: string, amount: number) => void;
}

export const StreamContext = createContext<StreamContextType>({} as any);

export const StreamProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [expression, setExpressionState] = useState<Expression>('idle');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isGlitchMode, setIsGlitchMode] = useState(false);
  const [customDanmakus, setCustomDanmakus] = useState<any[]>([]);
  const [customMessages, setCustomMessages] = useState<any[]>([]);

  const setExpression = useCallback((exp: Expression) => {
    setExpressionState(exp);
    if (exp === 'glitch') {
      setIsGlitchMode(true);
      playSound('glitch');
    } else {
      setIsGlitchMode(false);
    }
  }, []);

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode(prev => !prev);
    playSound('blip');
  }, []);

  const toggleGlitchMode = useCallback(() => {
    setIsGlitchMode(prev => {
      const next = !prev;
      setExpressionState(next ? 'glitch' : 'idle');
      if (next) playSound('glitch');
      return next;
    });
  }, []);

  const sendDanmaku = useCallback((text: string) => {
    if (!text.trim()) return;
    playSound('blip');
    const id = Date.now() + Math.random();
    setCustomDanmakus(prev => [...prev, { id, text, isUser: true }]);
    setCustomMessages(prev => [...prev, { id, user: '我', text, isUser: true }]);
  }, []);

  const sendGift = useCallback((giftName: string, amount: number) => {
    playSound('coin');
    setExpressionState('happy');
    const id = Date.now() + Math.random();
    const text = `赠送了 ${giftName}!`;
    setCustomDanmakus(prev => [...prev, { id, text, isSC: true, scAmount: amount, isUser: true }]);
    setCustomMessages(prev => [...prev, { id, user: '我', text, isSC: true, scAmount: amount, isUser: true }]);
    
    // Reset expression after 3 seconds unless changed
    setTimeout(() => {
      setExpressionState(prev => prev === 'happy' ? 'idle' : prev);
    }, 3000);
  }, []);

  return (
    <StreamContext.Provider value={{
      expression, setExpression,
      isDarkMode, toggleDarkMode,
      isGlitchMode, toggleGlitchMode,
      customDanmakus, sendDanmaku,
      customMessages, sendGift
    }}>
      {children}
    </StreamContext.Provider>
  );
};

export const useStream = () => useContext(StreamContext);
