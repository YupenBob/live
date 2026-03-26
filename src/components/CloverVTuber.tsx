import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStream } from '../contexts/StreamContext';
import { playSound } from '../utils/sounds';

type Expression = 'idle' | 'happy' | 'angry' | 'surprised' | 'glitch';

interface CloverVTuberProps {
  expression: Expression;
}

export function CloverVTuber({ expression: propExpression }: CloverVTuberProps) {
  const { expression: contextExpression, setExpression } = useStream();
  const expression = contextExpression || propExpression;
  
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 3000 + Math.random() * 2000);
    return () => clearInterval(blinkInterval);
  }, []);

  const handleInteract = () => {
    if (expression === 'glitch') return;
    playSound('blip');
    const nextExp = Math.random() > 0.5 ? 'surprised' : 'angry';
    setExpression(nextExp);
    
    // Reset after 2 seconds
    setTimeout(() => {
      setExpression(prev => (prev === nextExp ? 'idle' : prev));
    }, 2000);
  };

  // Using DiceBear API to generate a pixel art character
  const characterImg = "https://api.dicebear.com/7.x/pixel-art/svg?seed=CloverVTuber&backgroundColor=transparent"; 

  return (
    <div className="relative w-full h-full flex items-end justify-center cursor-pointer" onClick={handleInteract}>
      <motion.div 
        className="relative w-64 h-64 flex items-end justify-center mb-10"
        animate={{ 
          y: [0, -8, 0],
          rotate: expression === 'angry' ? [-1.5, 1.5, -1.5] : [0, 0, 0],
          scale: expression === 'surprised' ? [1, 1.05, 1] : [1, 1, 1]
        }}
        transition={{ 
          duration: 2.5, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
      >
        {/* Character Body Container */}
        <div className="absolute inset-0 flex items-end justify-center overflow-visible">
           <img 
             src={characterImg}
             alt="Clover VTuber"
             className={`w-full h-full object-contain object-bottom transition-all duration-300 drop-shadow-2xl ${expression === 'glitch' ? 'animate-pulse' : ''}`}
             style={{ 
               imageRendering: 'pixelated',
               filter: expression === 'angry' ? 'sepia(0.4) saturate(2.5) hue-rotate(-30deg)' : 
                       expression === 'happy' ? 'brightness(1.1) saturate(1.3)' : 
                       expression === 'glitch' ? 'contrast(3) brightness(1.2) hue-rotate(180deg) blur(1px)' : 'none'
             }}
           />
        </div>

        {/* Expression Overlays */}
        <AnimatePresence>
          {expression === 'happy' && (
            <motion.div 
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute top-10 -right-4 text-4xl"
            >
              ✨
            </motion.div>
          )}
          {expression === 'angry' && (
            <motion.div 
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 10, opacity: 0 }}
              className="absolute top-10 -left-4 text-4xl"
            >
              💢
            </motion.div>
          )}
          {expression === 'surprised' && (
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="absolute -top-10 text-4xl font-bold text-white drop-shadow-md"
            >
              !!
            </motion.div>
          )}
        </AnimatePresence>

        {/* Eye Blink Simulation */}
        {isBlinking && expression !== 'surprised' && (
          <div className="absolute top-[35%] w-full flex justify-center gap-8 pointer-events-none">
            <div className="w-4 h-1 bg-[#222] rounded-full" />
            <div className="w-4 h-1 bg-[#222] rounded-full" />
          </div>
        )}

        {/* Clover Motif (Floating) */}
        <motion.div 
          className="absolute top-20 left-1/2 -translate-x-1/2 text-2xl text-green-500 opacity-50"
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        >
          🍀
        </motion.div>
      </motion.div>
    </div>
  );
}
