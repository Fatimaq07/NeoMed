import React, { useState } from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface BodyPart {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

interface SelectedSymptom {
  bodyPart: string;
  severity: number;
  type: string;
  heat: number;
}

interface BodyMapProps {
  onSymptomSelect: (symptom: SelectedSymptom) => void;
  selectedSymptoms: SelectedSymptom[];
}

const BodyMap: React.FC<BodyMapProps> = ({ onSymptomSelect, selectedSymptoms }) => {
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);

  const bodyParts: BodyPart[] = [
    { id: 'head', name: 'Head', x: 45, y: 5, width: 10, height: 12 },
    { id: 'neck', name: 'Neck', x: 47, y: 17, width: 6, height: 8 },
    { id: 'left-shoulder', name: 'Left Shoulder', x: 35, y: 25, width: 8, height: 8 },
    { id: 'right-shoulder', name: 'Right Shoulder', x: 57, y: 25, width: 8, height: 8 },
    { id: 'chest', name: 'Chest', x: 42, y: 25, width: 16, height: 15 },
    { id: 'left-arm', name: 'Left Arm', x: 28, y: 33, width: 6, height: 20 },
    { id: 'right-arm', name: 'Right Arm', x: 66, y: 33, width: 6, height: 20 },
    { id: 'abdomen', name: 'Abdomen', x: 42, y: 40, width: 16, height: 12 },
    { id: 'left-leg', name: 'Left Leg', x: 42, y: 65, width: 6, height: 25 },
    { id: 'right-leg', name: 'Right Leg', x: 52, y: 65, width: 6, height: 25 },
  ];

  const getSymptomIntensity = (bodyPartId: string) => {
    const symptom = selectedSymptoms.find(s => s.bodyPart === bodyPartId);
    return symptom ? symptom.severity : 0;
  };

  const getHeatIntensity = (bodyPartId: string) => {
    const symptom = selectedSymptoms.find(s => s.bodyPart === bodyPartId);
    return symptom ? symptom.heat : 0;
  };

  const handlePartClick = (bodyPart: BodyPart) => {
    const existingSymptom = selectedSymptoms.find(s => s.bodyPart === bodyPart.id);
    onSymptomSelect({
      bodyPart: bodyPart.id,
      severity: existingSymptom ? existingSymptom.severity : 3,
      type: existingSymptom ? existingSymptom.type : 'aching',
      heat: existingSymptom ? existingSymptom.heat : 2
    });
  };

  return (
    <div className="relative w-full h-full bg-gray-900/20 backdrop-blur-sm rounded-2xl border border-cyan-500/20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-emerald-500/10" />
      
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full relative z-10"
        style={{ filter: 'drop-shadow(0 0 20px rgba(6, 182, 212, 0.3))' }}
      >
        {bodyParts.map(part => {
          const intensity = getSymptomIntensity(part.id);
          const heat = getHeatIntensity(part.id);
          const isSelected = intensity > 0;
          const isHovered = hoveredPart === part.id;

          return (
            <g key={part.id}>
              {/* Heat effect background */}
              {heat > 0 && (
                <motion.ellipse
                  cx={part.x + part.width / 2}
                  cy={part.y + part.height / 2}
                  rx={part.width * 0.8}
                  ry={part.height * 0.8}
                  fill={`url(#heatGradient-${part.id})`}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              )}
              
              {/* Body part */}
              <motion.rect
                x={part.x}
                y={part.y}
                width={part.width}
                height={part.height}
                rx="2"
                fill={clsx(
                  'cursor-pointer transition-all duration-300',
                  isSelected 
                    ? 'rgba(239, 68, 68, 0.6)' 
                    : isHovered 
                      ? 'rgba(6, 182, 212, 0.4)'
                      : 'rgba(6, 182, 212, 0.2)'
                )}
                stroke={clsx(
                  isSelected ? '#ef4444' : '#06b6d4'
                )}
                strokeWidth="0.5"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onMouseEnter={() => setHoveredPart(part.id)}
                onMouseLeave={() => setHoveredPart(null)}
                onClick={() => handlePartClick(part)}
              />

              {/* Pain intensity indicator */}
              {intensity > 0 && (
                <motion.circle
                  cx={part.x + part.width + 2}
                  cy={part.y + 2}
                  r="1.5"
                  fill={intensity > 7 ? '#ef4444' : intensity > 4 ? '#f59e0b' : '#10b981'}
                  initial={{ scale: 0 }}
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
            </g>
          );
        })}

        {/* Heat gradients */}
        <defs>
          {bodyParts.map(part => (
            <radialGradient key={`heatGradient-${part.id}`} id={`heatGradient-${part.id}`}>
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0.0" />
            </radialGradient>
          ))}
        </defs>
      </svg>

      {/* Hover tooltip */}
      {hoveredPart && (
        <motion.div
          className="absolute top-4 left-4 bg-gray-900/90 backdrop-blur-sm border border-cyan-500/30 rounded-lg px-3 py-1 text-cyan-100 text-sm"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {bodyParts.find(p => p.id === hoveredPart)?.name}
        </motion.div>
      )}
    </div>
  );
};

export default BodyMap;