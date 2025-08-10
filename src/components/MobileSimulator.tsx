import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Wifi, Battery, Signal } from 'lucide-react';

interface MobileSimulatorProps {
  children: React.ReactNode;
}

const MobileSimulator: React.FC<MobileSimulatorProps> = ({ children }) => {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <motion.div
        className="relative"
        initial={{ opacity: 0, scale: 0.8, rotateY: 15 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Phone Frame */}
        <div className="relative w-[380px] h-[820px] bg-gray-900 rounded-[3rem] shadow-2xl border-4 border-gray-800">
          {/* Screen Reflection */}
          <div className="absolute inset-2 rounded-[2.5rem] bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none z-20" />
          
          {/* Notch */}
          <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-full z-30" />
          
          {/* Screen */}
          <div className="absolute inset-4 rounded-[2rem] bg-gray-950 overflow-hidden">
            {/* Status Bar */}
            <div className="relative z-10 h-12 bg-gray-900/80 backdrop-blur-sm flex items-center justify-between px-6 text-white">
              <div className="flex items-center gap-1">
                <span className="text-sm font-medium">9:41</span>
              </div>
              <div className="flex items-center gap-2">
                <Signal className="w-4 h-4" />
                <Wifi className="w-4 h-4" />
                <Battery className="w-4 h-4" />
              </div>
            </div>
            
            {/* App Content */}
            <div className="h-[calc(100%-3rem)] relative overflow-hidden">
              {children}
            </div>
            
            {/* Home Indicator */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full" />
          </div>

          {/* Phone Buttons */}
          <div className="absolute left-0 top-32 w-1 h-12 bg-gray-700 rounded-r-full" />
          <div className="absolute left-0 top-48 w-1 h-8 bg-gray-700 rounded-r-full" />
          <div className="absolute left-0 top-60 w-1 h-8 bg-gray-700 rounded-r-full" />
          <div className="absolute right-0 top-40 w-1 h-16 bg-gray-700 rounded-l-full" />
        </div>

        {/* Ambient Glow */}
        <div className="absolute inset-0 rounded-[3rem] shadow-[0_0_100px_rgba(6,182,212,0.3)] pointer-events-none" />
      </motion.div>
    </div>
  );
};

export default MobileSimulator;