import React from 'react';
import { motion } from 'framer-motion';
import { Thermometer, Zap, Clock, Mic } from 'lucide-react';
import clsx from 'clsx';

interface SelectedSymptom {
  bodyPart: string;
  severity: number;
  type: string;
  heat: number;
}

interface SymptomControlsProps {
  selectedSymptom: SelectedSymptom | null;
  onSymptomUpdate: (symptom: SelectedSymptom) => void;
}

const SymptomControls: React.FC<SymptomControlsProps> = ({ selectedSymptom, onSymptomUpdate }) => {
  const symptomTypes = [
    { id: 'aching', label: 'Aching', color: 'text-blue-400' },
    { id: 'sharp', label: 'Sharp', color: 'text-red-400' },
    { id: 'burning', label: 'Burning', color: 'text-orange-400' },
    { id: 'tingling', label: 'Tingling', color: 'text-purple-400' },
    { id: 'cramping', label: 'Cramping', color: 'text-yellow-400' },
    { id: 'stabbing', label: 'Stabbing', color: 'text-red-600' }
  ];

  if (!selectedSymptom) {
    return (
      <div className="bg-gray-900/40 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6 h-full flex items-center justify-center">
        <div className="text-center text-cyan-300/60">
          <Zap className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-lg">Select a body part to configure symptoms</p>
        </div>
      </div>
    );
  }

  const handleSliderChange = (field: keyof SelectedSymptom, value: number) => {
    onSymptomUpdate({
      ...selectedSymptom,
      [field]: value
    });
  };

  const handleTypeChange = (type: string) => {
    onSymptomUpdate({
      ...selectedSymptom,
      type
    });
  };

  return (
    <motion.div
      className="bg-gray-900/40 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-6 h-full"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-xl font-semibold text-cyan-100 mb-2 capitalize">
            {selectedSymptom.bodyPart.replace('-', ' ')} Symptoms
          </h3>
        </div>

        {/* Pain Severity */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-red-400" />
            <label className="text-cyan-100 font-medium">
              Pain Severity: {selectedSymptom.severity}/10
            </label>
          </div>
          <div className="relative">
            <input
              type="range"
              min="0"
              max="10"
              value={selectedSymptom.severity}
              onChange={(e) => handleSliderChange('severity', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
              style={{
                background: `linear-gradient(to right, #10b981 0%, #f59e0b ${selectedSymptom.severity * 5}%, #ef4444 ${selectedSymptom.severity * 10}%, #374151 ${selectedSymptom.severity * 10}%)`
              }}
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>No Pain</span>
              <span>Severe</span>
            </div>
          </div>
        </div>

        {/* Heat/Temperature */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Thermometer className="w-5 h-5 text-orange-400" />
            <label className="text-cyan-100 font-medium">
              Heat Level: {selectedSymptom.heat}/5
            </label>
          </div>
          <input
            type="range"
            min="0"
            max="5"
            value={selectedSymptom.heat}
            onChange={(e) => handleSliderChange('heat', parseInt(e.target.value))}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #06b6d4 0%, #f59e0b ${selectedSymptom.heat * 20}%, #ef4444 100%)`
            }}
          />
        </div>

        {/* Symptom Type */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-purple-400" />
            <label className="text-cyan-100 font-medium">Symptom Type</label>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {symptomTypes.map(type => (
              <motion.button
                key={type.id}
                onClick={() => handleTypeChange(type.id)}
                className={clsx(
                  'px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  'border backdrop-blur-sm',
                  selectedSymptom.type === type.id
                    ? 'bg-cyan-500/20 border-cyan-400 text-cyan-100'
                    : 'bg-gray-800/40 border-gray-600 text-gray-300 hover:bg-gray-700/40'
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {type.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Voice Input */}
        <div className="pt-4 border-t border-gray-700">
          <motion.button
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white py-3 rounded-xl font-medium"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Mic className="w-5 h-5" />
            Describe Symptoms
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default SymptomControls;