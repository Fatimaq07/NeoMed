import React from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Moon, Volume2, Vibrate } from 'lucide-react';

const SettingsPanel: React.FC = () => {
  const settingsGroups = [
    {
      title: 'Profile',
      items: [
        { icon: User, label: 'Personal Information', description: 'Update your profile details' },
        { icon: Shield, label: 'Privacy Settings', description: 'Control your data sharing' }
      ]
    },
    {
      title: 'Preferences',
      items: [
        { icon: Bell, label: 'Notifications', description: 'Manage alert preferences' },
        { icon: Volume2, label: 'Audio Feedback', description: 'Sound and voice settings' },
        { icon: Vibrate, label: 'Haptic Feedback', description: 'Touch response settings' },
        { icon: Moon, label: 'Dark Mode', description: 'Always on', toggle: true }
      ]
    }
  ];

  return (
    <div className="h-full overflow-y-auto bg-gray-950/40 backdrop-blur-sm">
      <div className="p-4 space-y-6">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-cyan-100 mb-2">Settings</h2>
          <p className="text-gray-400 text-sm">Customize your NeoMed experience</p>
        </div>

        {settingsGroups.map((group, groupIndex) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: groupIndex * 0.1 }}
            className="space-y-3"
          >
            <h3 className="text-cyan-300 font-medium text-sm uppercase tracking-wider">
              {group.title}
            </h3>
            <div className="space-y-2">
              {group.items.map((item, itemIndex) => (
                <motion.div
                  key={item.label}
                  className="bg-gray-800/40 border border-gray-700/50 rounded-lg p-3 cursor-pointer hover:bg-gray-700/40 transition-all duration-200"
                  whileHover={{ x: 2 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-700/50 rounded-lg flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-cyan-100 font-medium text-sm">{item.label}</p>
                      <p className="text-gray-400 text-xs">{item.description}</p>
                    </div>
                    {item.toggle && (
                      <div className="w-10 h-6 bg-cyan-500/20 rounded-full border border-cyan-500/30 flex items-center px-1">
                        <div className="w-4 h-4 bg-cyan-400 rounded-full ml-auto" />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}

        <motion.div
          className="pt-4 border-t border-gray-700/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <p className="text-center text-gray-500 text-xs">
            NeoMed v1.0.0 - Medical visualization platform
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default SettingsPanel;