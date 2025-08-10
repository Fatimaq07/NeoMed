import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Wifi, Battery, Signal } from 'lucide-react';
import Header from './Header';
import TabNavigation from './TabNavigation';
import BodyMap from './BodyMap';
import SymptomControls from './SymptomControls';
import AIChat from './AIChat';
import SettingsPanel from './SettingsPanel';

interface SelectedSymptom {
  bodyPart: string;
  severity: number;
  type: string;
  heat: number;
}

const MobileInterface: React.FC = () => {
  const [activeTab, setActiveTab] = useState('body');
  const [selectedSymptoms, setSelectedSymptoms] = useState<SelectedSymptom[]>([]);
  const [currentSymptom, setCurrentSymptom] = useState<SelectedSymptom | null>(null);

  const handleSymptomSelect = (symptom: SelectedSymptom) => {
    const existingIndex = selectedSymptoms.findIndex(s => s.bodyPart === symptom.bodyPart);
    
    if (existingIndex >= 0) {
      const updated = [...selectedSymptoms];
      updated[existingIndex] = symptom;
      setSelectedSymptoms(updated);
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
    
    setCurrentSymptom(symptom);
    
    // Auto-switch to symptoms tab when a body part is selected
    if (activeTab === 'body') {
      setTimeout(() => setActiveTab('symptoms'), 300);
    }
  };

  const handleSymptomUpdate = (updatedSymptom: SelectedSymptom) => {
    const updatedSymptoms = selectedSymptoms.map(symptom =>
      symptom.bodyPart === updatedSymptom.bodyPart ? updatedSymptom : symptom
    );
    setSelectedSymptoms(updatedSymptoms);
    setCurrentSymptom(updatedSymptom);
  };

  const handleExportReport = () => {
    const report = {
      timestamp: new Date().toISOString(),
      symptoms: selectedSymptoms,
      summary: {
        totalSymptoms: selectedSymptoms.length,
        averageSeverity: selectedSymptoms.length > 0 
          ? selectedSymptoms.reduce((sum, s) => sum + s.severity, 0) / selectedSymptoms.length
          : 0,
        mostAffectedAreas: selectedSymptoms
          .sort((a, b) => b.severity - a.severity)
          .slice(0, 3)
          .map(s => ({ area: s.bodyPart, severity: s.severity }))
      }
    };

    const dataStr = JSON.stringify(report, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `neomed-report-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'body':
        return (
          <div className="h-full p-4">
            <BodyMap 
              onSymptomSelect={handleSymptomSelect}
              selectedSymptoms={selectedSymptoms}
            />
          </div>
        );
      case 'symptoms':
        return (
          <div className="h-full p-4">
            <SymptomControls
              selectedSymptom={currentSymptom}
              onSymptomUpdate={handleSymptomUpdate}
            />
          </div>
        );
      case 'chat':
        return (
          <div className="h-full">
            <AIChat />
          </div>
        );
      case 'settings':
        return <SettingsPanel />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      className="relative mx-auto"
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
          <div className="h-[calc(100%-3rem)] relative overflow-hidden flex flex-col">
            {/* App Header */}
            <Header symptoms={selectedSymptoms} onExport={handleExportReport} />
            
            {/* Tab Content */}
            <div className="flex-1 relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  {renderTabContent()}
                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Bottom Navigation */}
            <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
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
  );
};

export default MobileInterface;