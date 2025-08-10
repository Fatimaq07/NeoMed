import React from 'react';
import { motion } from 'framer-motion';
import { User, MessageCircle, Activity, Settings } from 'lucide-react';
import clsx from 'clsx';

interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'body', label: 'Body Map', icon: User },
    { id: 'symptoms', label: 'Symptoms', icon: Activity },
    { id: 'chat', label: 'AI Chat', icon: MessageCircle },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <div className="bg-gray-900/80 backdrop-blur-sm border-t border-cyan-500/20 p-2">
      <div className="flex justify-around">
        {tabs.map(tab => (
          <motion.button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={clsx(
              'flex flex-col items-center gap-1 px-4 py-2 rounded-lg text-xs font-medium transition-all duration-200',
              activeTab === tab.id
                ? 'bg-cyan-500/20 text-cyan-300'
                : 'text-gray-400 hover:text-gray-200'
            )}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <tab.icon className={clsx(
              'w-5 h-5',
              activeTab === tab.id ? 'text-cyan-400' : 'text-gray-400'
            )} />
            <span>{tab.label}</span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default TabNavigation;