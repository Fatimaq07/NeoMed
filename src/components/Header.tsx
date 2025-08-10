import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Activity, FileText, Download } from 'lucide-react';

interface SelectedSymptom {
  bodyPart: string;
  severity: number;
  type: string;
  heat: number;
}

interface HeaderProps {
  symptoms: SelectedSymptom[];
  onExport: () => void;
}

const Header: React.FC<HeaderProps> = ({ symptoms, onExport }) => {
  const symptomsCount = symptoms.length;
  const avgSeverity = symptoms.length > 0 
    ? Math.round(symptoms.reduce((sum, s) => sum + s.severity, 0) / symptoms.length)
    : 0;

  return (
    <div className="bg-gray-900/80 backdrop-blur-sm border-b border-cyan-500/20 p-4">
      <div className="flex items-center justify-between mb-3">
        <motion.div 
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-xl flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-white">NeoMed</h1>
            <p className="text-xs text-cyan-300">Live Symptom Tracker</p>
          </div>
        </motion.div>

        <motion.button
          onClick={onExport}
          className="bg-gradient-to-r from-cyan-500 to-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Download className="w-4 h-4" />
          Export Report
        </motion.button>
      </div>

      {/* Status Indicators */}
      <div className="grid grid-cols-2 gap-3">
        <motion.div 
          className="bg-gray-800/60 rounded-lg p-3 border border-gray-700/50"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-2 mb-1">
            <Activity className="w-4 h-4 text-cyan-400" />
            <span className="text-xs text-gray-300">Active Symptoms</span>
          </div>
          <p className="text-lg font-bold text-white">{symptomsCount}</p>
        </motion.div>

        <motion.div 
          className="bg-gray-800/60 rounded-lg p-3 border border-gray-700/50"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-1">
            <FileText className="w-4 h-4 text-orange-400" />
            <span className="text-xs text-gray-300">Avg. Severity</span>
          </div>
          <p className="text-lg font-bold text-white">{avgSeverity}/10</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Header;