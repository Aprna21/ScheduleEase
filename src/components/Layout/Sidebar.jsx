import React from 'react';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Calendar, 
  CheckSquare, 
  BarChart3, 
  Settings,
  LogOut
} from 'lucide-react';
import { Logo } from './Logo';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, color: 'from-blue-500 to-cyan-500' },
  { id: 'calendar', label: 'Calendar', icon: Calendar, color: 'from-purple-500 to-pink-500' },
  { id: 'tasks', label: 'Tasks', icon: CheckSquare, color: 'from-green-500 to-emerald-500' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, color: 'from-orange-500 to-red-500' },
  { id: 'settings', label: 'Settings', icon: Settings, color: 'from-indigo-500 to-purple-500' },
];

export function Sidebar({ currentView, onViewChange, darkMode, onToggleDarkMode, onLogout }) {
  // Theme-aware animation variants
  const sidebarVariants = {
    light: {
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
      transition: { duration: 0.3 }
    },
    dark: {
      boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.2)",
      background: "linear-gradient(135deg, #111827 0%, #1f2937 100%)",
      transition: { duration: 0.3 }
    }
  };

  const logoVariants = {
    hover: {
      scale: 1.05,
      rotate: [0, -5, 5, 0],
      transition: { duration: 0.3 }
    }
  };

  const menuItemVariants = {
    hover: {
      scale: 1.02,
      x: 5,
      transition: { duration: 0.2 }
    },
    tap: {
      scale: 0.98,
      transition: { duration: 0.1 }
    }
  };

  const floatingVariants = {
    animate: {
      y: [0, -8, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const glowVariants = {
    animate: {
      boxShadow: darkMode 
        ? [
            "0 0 20px rgba(59, 130, 246, 0.3)",
            "0 0 40px rgba(147, 51, 234, 0.3)",
            "0 0 20px rgba(59, 130, 246, 0.3)"
          ]
        : [
            "0 0 20px rgba(59, 130, 246, 0.2)",
            "0 0 40px rgba(147, 51, 234, 0.2)",
            "0 0 20px rgba(59, 130, 246, 0.2)"
          ],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.div
      initial={{ x: -300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`w-64 h-screen border-r flex flex-col relative overflow-hidden ${
        darkMode ? 'bg-gradient-to-b from-slate-950 via-purple-950 to-indigo-950 border-purple-600/30' 
        : 'bg-gradient-to-b from-white via-gray-50 to-white border-gray-200'
      }`}
    >
      

      {/* Logo */}
      <motion.div 
        className="p-6 border-b border-gray-200 dark:border-gray-700 relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Logo size="default" animated={true} />
      </motion.div>

      {/* Navigation */}
      <nav className="flex-1 p-4 relative z-10">
        <motion.ul 
          className="space-y-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <motion.li 
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <motion.button
                  variants={menuItemVariants}
                  whileHover="hover"
                  whileTap="tap"
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-300 relative overflow-hidden ${
                    isActive
                      ? darkMode
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                        : 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 border border-blue-200 shadow-md'
                      : darkMode
                      ? 'text-gray-300 hover:bg-gray-800/50 hover:text-white hover:shadow-md backdrop-blur-sm'
                      : 'text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 hover:shadow-md backdrop-blur-sm'
                  }`}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-400 to-purple-400"
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                  
                  {/* Background gradient for active state */}
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                  
                  <motion.div
                    className={`p-2 rounded-lg ${
                      isActive 
                        ? 'bg-white/20 backdrop-blur-sm' 
                        : darkMode 
                        ? 'bg-gray-800/50' 
                        : 'bg-white/50'
                    }`}
                    whileHover={{ rotate: 5, scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>
                  <span className="font-medium relative z-10">{item.label}</span>
                  
                  {/* Active indicator dot */}
                  {isActive && (
                    <motion.div
                      className="ml-auto w-2 h-2 bg-white rounded-full relative z-10"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </motion.button>
              </motion.li>
            );
          })}
        </motion.ul>
      </nav>

      {/* Logout Section */}
      <motion.div 
        className="p-4 border-t border-gray-200 dark:border-gray-700 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <motion.button
          variants={menuItemVariants}
          whileHover="hover"
          whileTap="tap"
          onClick={onLogout}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-300 relative overflow-hidden ${
            darkMode
              ? 'text-red-400 hover:bg-red-900/20 hover:text-red-300 hover:shadow-md backdrop-blur-sm'
              : 'text-red-600 hover:bg-red-50 hover:text-red-700 hover:shadow-md backdrop-blur-sm'
          }`}
        >
          <motion.div
            className={`p-2 rounded-lg ${
              darkMode 
                ? 'bg-red-900/20' 
                : 'bg-red-50'
            }`}
            whileHover={{ rotate: 5, scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            <LogOut className="w-5 h-5" />
          </motion.div>
          <span className="font-medium relative z-10">Logout</span>
        </motion.button>
      </motion.div>


    </motion.div>
  );
}