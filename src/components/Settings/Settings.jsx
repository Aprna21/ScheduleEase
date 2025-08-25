import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Volume2, Moon, Settings as SettingsIcon } from 'lucide-react';
import { useSettings } from '../../hooks/useSettings';
import { playNotificationSound } from '../../utils/notifications';

export function Settings({ darkMode }) {
  const { settings, setSettings } = useSettings();

  const toggleSwitch = (enabled) => (
    <motion.div
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        enabled ? 'bg-purple-600' : 'bg-gray-300'
      }`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.span
        className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform"
        animate={{ 
          x: enabled ? 20 : 4,
          transition: { type: "spring", stiffness: 500, damping: 30 }
        }}
      />
    </motion.div>
  );

  return (
    <div className={`p-8 relative overflow-hidden ${darkMode ? 'bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 min-h-screen' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen'}`}>
      {/* Animated Wave Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary Wave */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-96"
          animate={{
            background: [
              "linear-gradient(45deg, rgba(59, 130, 246, 0.2) 0%, rgba(147, 51, 234, 0.2) 50%, rgba(236, 72, 153, 0.2) 100%)",
              "linear-gradient(45deg, rgba(16, 185, 129, 0.2) 0%, rgba(59, 130, 246, 0.2) 50%, rgba(147, 51, 234, 0.2) 100%)",
              "linear-gradient(45deg, rgba(245, 158, 11, 0.2) 0%, rgba(239, 68, 68, 0.2) 50%, rgba(16, 185, 129, 0.2) 100%)",
              "linear-gradient(45deg, rgba(59, 130, 246, 0.2) 0%, rgba(147, 51, 234, 0.2) 50%, rgba(236, 72, 153, 0.2) 100%)"
            ]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          style={{
            clipPath: "polygon(0 60%, 100% 40%, 100% 100%, 0% 100%)"
          }}
        />
        
        {/* Secondary Wave */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-80"
          animate={{
            background: [
              "linear-gradient(45deg, rgba(139, 92, 246, 0.15) 0%, rgba(59, 130, 246, 0.15) 50%, rgba(16, 185, 129, 0.15) 100%)",
              "linear-gradient(45deg, rgba(236, 72, 153, 0.15) 0%, rgba(245, 158, 11, 0.15) 50%, rgba(239, 68, 68, 0.15) 100%)",
              "linear-gradient(45deg, rgba(59, 130, 246, 0.15) 0%, rgba(147, 51, 234, 0.15) 50%, rgba(139, 92, 246, 0.15) 100%)",
              "linear-gradient(45deg, rgba(139, 92, 246, 0.15) 0%, rgba(59, 130, 246, 0.15) 50%, rgba(16, 185, 129, 0.15) 100%)"
            ]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          style={{
            clipPath: "polygon(0 70%, 100% 50%, 100% 100%, 0% 100%)"
          }}
        />


      </div>

      {/* Header */}
      <motion.div 
        className="flex items-center space-x-3 mb-8 relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center space-x-4 mb-6">
          <motion.div
            className={`p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20`}
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.2 }}
          >
            <SettingsIcon className={`w-8 h-8 text-blue-500`} />
          </motion.div>
          <div>
            <motion.h1 
              className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              Settings
            </motion.h1>
            <motion.p 
              className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              Minimal controls for sound and quiet hours
            </motion.p>
          </div>
        </div>
      </motion.div>
      {/* Settings Grid - Minimal controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {/* Notification Sound Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className={`${
            darkMode ? 'bg-slate-900/90 backdrop-blur-sm border-purple-600/30 shadow-2xl' : 'bg-white'
          } p-6 rounded-xl shadow-lg border ${
            darkMode ? 'border-purple-600/30' : 'border-gray-200'
          } relative overflow-hidden`}
          whileHover={{ 
            scale: 1.02,
            boxShadow: darkMode 
              ? "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.3)"
              : "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
          }}
        >
          <div className="flex items-center space-x-3 mb-6 relative z-10">
            <div className={`p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20`}>
              <Bell className={`w-5 h-5 text-blue-500`} />
            </div>
            <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Notifications & Sound
            </h3>
          </div>

          <div className="space-y-5 relative z-10">
            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div>
                <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>Enable Sound</span>
                <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Toggle reminder sound for notifications</p>
              </div>
              <motion.button
                onClick={() => setSettings({ ...settings, enableSound: !settings.enableSound })}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {toggleSwitch(settings.enableSound)}
              </motion.button>
            </div>

            {/* Sound Style */}
            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div>
                <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>Sound Style</span>
                <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Choose your reminder tone</p>
              </div>
              <select
                value={settings.soundName}
                onChange={(e) => setSettings({ ...settings, soundName: e.target.value })}
                className={`px-3 py-2 rounded-lg border ${darkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-gray-300 text-gray-900'}`}
              >
                <option value="chime">Chime (pleasant)</option>
                <option value="ping">Ping (quick)</option>
                <option value="bell">Bell (classic)</option>
                <option value="digital">Digital (UI)</option>
                <option value="soft">Soft (gentle)</option>
                <option value="wood">Wood (tick)</option>
              </select>
            </div>

            {/* Volume */}
            <div className="p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>Volume</span>
                  <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Applies to non-silent modes</p>
                </div>
                <Volume2 className={`w-5 h-5 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.volume}
                onChange={(e) => setSettings({ ...settings, volume: Number(e.target.value) })}
                className="w-full"
              />
              <div className="mt-3 flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => playNotificationSound('slotStart', settings)}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg"
                >
                  Test Sound
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Do Not Disturb */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`${
            darkMode ? 'bg-slate-900/90 backdrop-blur-sm border-purple-600/30 shadow-2xl' : 'bg-white'
          } p-6 rounded-xl shadow-lg border ${
            darkMode ? 'border-purple-600/30' : 'border-gray-200'
          } relative overflow-hidden`}
          whileHover={{ 
            scale: 1.02,
            boxShadow: darkMode 
              ? "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.3)"
              : "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
          }}
        >
          <div className="flex items-center space-x-3 mb-6 relative z-10">
            <div className={`p-2 rounded-lg bg-purple-50 dark:bg-purple-900/20`}>
              <Moon className={`w-5 h-5 text-purple-500`} />
            </div>
            <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Quiet Hours (DND)
            </h3>
          </div>

          <div className="space-y-5 relative z-10">
            <div className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div>
                <span className={`font-medium ${darkMode ? 'text-gray-200' : 'text-gray-700'}`}>Enable DND</span>
                <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Mute notifications during set hours</p>
              </div>
              <motion.button
                onClick={() => setSettings({ ...settings, dndEnabled: !settings.dndEnabled })}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {toggleSwitch(settings.dndEnabled)}
              </motion.button>
            </div>

            <div className="grid grid-cols-2 gap-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
              <div>
                <label className={`block text-sm mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Start</label>
                <input
                  type="time"
                  value={settings.dndStart}
                  onChange={(e) => setSettings({ ...settings, dndStart: e.target.value })}
                  className={`${darkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-gray-300 text-gray-900'} w-full px-3 py-2 rounded-lg border`}
                  disabled={!settings.dndEnabled}
                />
              </div>
              <div>
                <label className={`block text-sm mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>End</label>
                <input
                  type="time"
                  value={settings.dndEnd}
                  onChange={(e) => setSettings({ ...settings, dndEnd: e.target.value })}
                  className={`${darkMode ? 'bg-gray-800 border-gray-700 text-gray-100' : 'bg-white border-gray-300 text-gray-900'} w-full px-3 py-2 rounded-lg border`}
                  disabled={!settings.dndEnabled}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      {/* End minimal settings */}
    </div>
  );
} 