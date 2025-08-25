import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '../Layout/Sidebar';
import { Dashboard } from './Dashboard';
import { TaskList } from '../Tasks/TaskList';
import { CalendarView } from '../Calendar/CalendarView';
import { Analytics } from '../Analytics/Analytics';
import { TaskModal } from '../Tasks/TaskModal';
import { Settings } from '../Settings/Settings';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useTasks } from '../../hooks/useTasks';
import { useSettings } from '../../hooks/useSettings';
import { useSchedulerNotifications } from '../../hooks/useSchedulerNotifications';
import { notifyWithToast } from '../../utils/notifications';

export const MainDashboard = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [darkMode, setDarkMode] = useLocalStorage('schedease-dark-mode', false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const { tasks, addTask } = useTasks();
  const { settings } = useSettings();
  const navigate = useNavigate();

  // Schedule-driven notifications (quiet hours and sound mode respected inside notify)
  useSchedulerNotifications(tasks, settings);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleAddTask = (taskData) => {
    const t = addTask(taskData);
    notifyWithToast(`Task created: ${t.title}`, 'slotStart', settings);
    setIsTaskModalOpen(false);
  };

  const handleLogout = () => {
    // Clear any stored data if needed
    localStorage.removeItem('schedease-dark-mode');
    // Navigate back to login page
    navigate('/login');
  };

  // Enhanced theme-aware animation variants
  const backgroundVariants = {
    light: {
      background: [
        "radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.1) 0%, transparent 50%)",
        "radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.1) 0%, transparent 50%)",
        "radial-gradient(circle at 40% 40%, rgba(120, 219, 255, 0.1) 0%, transparent 50%)",
        "radial-gradient(circle at 20% 80%, rgba(120, 119, 198, 0.1) 0%, transparent 50%)"
      ],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    dark: {
      background: [
        "radial-gradient(circle at 10% 90%, rgba(59, 130, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 90% 10%, rgba(147, 51, 234, 0.15) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.1) 0%, transparent 50%)",
        "radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.15) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(245, 158, 11, 0.15) 0%, transparent 50%), radial-gradient(circle at 60% 40%, rgba(239, 68, 68, 0.1) 0%, transparent 50%)",
        "radial-gradient(circle at 30% 70%, rgba(139, 92, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 70% 30%, rgba(59, 130, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 40% 60%, rgba(236, 72, 153, 0.1) 0%, transparent 50%)",
        "radial-gradient(circle at 10% 90%, rgba(59, 130, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 90% 10%, rgba(147, 51, 234, 0.15) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(236, 72, 153, 0.1) 0%, transparent 50%)"
      ],
      transition: {
        duration: 15,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const pageVariants = {
    initial: { opacity: 0, x: 20, scale: 0.95 },
    animate: { 
      opacity: 1, 
      x: 0, 
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0, 
      x: -20, 
      scale: 0.95,
      transition: {
        duration: 0.2,
        ease: "easeIn"
      }
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            darkMode={darkMode} 
            onViewChange={setCurrentView}
            onAddTask={() => setIsTaskModalOpen(true)}
          />
        );
      case 'calendar':
        return <CalendarView darkMode={darkMode} />;
      case 'tasks':
        return <TaskList darkMode={darkMode} />;
      case 'analytics':
        return <Analytics darkMode={darkMode} />;
      case 'settings':
        return <Settings darkMode={darkMode} />;
      default:
        return null;
    }
  };

  return (
    <motion.div 
      className={`min-h-screen transition-colors duration-500 relative overflow-hidden ${
        darkMode 
          ? 'bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950' 
          : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
      }`}
      variants={backgroundVariants}
      animate={darkMode ? "dark" : "light"}
    >
      {/* Schedule Ease 3D Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Soft Ambient Lighting */}
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.15) 0%, rgba(147, 51, 234, 0.1) 25%, rgba(236, 72, 153, 0.05) 50%, transparent 70%)",
              "radial-gradient(circle at 80% 20%, rgba(16, 185, 129, 0.15) 0%, rgba(59, 130, 246, 0.1) 25%, rgba(147, 51, 234, 0.05) 50%, transparent 70%)",
              "radial-gradient(circle at 40% 40%, rgba(245, 158, 11, 0.15) 0%, rgba(239, 68, 68, 0.1) 25%, rgba(16, 185, 129, 0.05) 50%, transparent 70%)",
              "radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.15) 0%, rgba(147, 51, 234, 0.1) 25%, rgba(236, 72, 153, 0.05) 50%, transparent 70%)"
            ]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Floating Calendar Icons */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`calendar-${i}`}
            className="absolute"
            style={{
              left: `${10 + (i * 10)}%`,
              top: `${15 + (i * 8)}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 5, -5, 0],
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 8 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeInOut"
            }}
          >
            <div className="w-16 h-20 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 shadow-lg">
              <div className="w-full h-6 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-t-lg"></div>
              <div className="p-2">
                <div className="grid grid-cols-7 gap-1">
                  {[...Array(28)].map((_, j) => (
                    <div
                      key={j}
                      className={`w-1.5 h-1.5 rounded-full ${
                        j < 7 ? 'bg-blue-400/40' : 'bg-white/20'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Floating Clock Gears */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`gear-${i}`}
            className="absolute"
            style={{
              right: `${15 + (i * 12)}%`,
              top: `${25 + (i * 10)}%`,
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 12 + i * 2,
              repeat: Infinity,
              delay: i * 1.2,
              ease: "linear"
            }}
          >
            <div className="relative">
              {/* Outer Gear */}
              <div className="w-20 h-20 relative">
                <div className="absolute inset-0 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"></div>
                {[...Array(8)].map((_, j) => (
                  <div
                    key={j}
                    className="absolute w-3 h-8 bg-gradient-to-b from-blue-400/40 to-purple-400/40 rounded-full"
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: `translate(-50%, -50%) rotate(${j * 45}deg) translateY(-12px)`,
                      transformOrigin: 'center'
                    }}
                  />
                ))}
              </div>
              {/* Inner Gear */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-white/20 border border-white/30"></div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Floating Time Indicators */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`time-${i}`}
            className="absolute"
            style={{
              left: `${20 + (i * 15)}%`,
              bottom: `${20 + (i * 8)}%`,
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 6 + i * 0.8,
              repeat: Infinity,
              delay: i * 1.5,
              ease: "easeInOut"
            }}
          >
            <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 flex items-center justify-center">
              <div className="w-6 h-6 relative">
                <div className="absolute inset-0 rounded-full bg-white/20"></div>
                <div className="absolute top-1 left-1/2 w-0.5 h-2 bg-white/60 transform -translate-x-1/2"></div>
                <div className="absolute top-1/2 right-1 w-1.5 h-0.5 bg-white/60 transform -translate-y-1/2"></div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Subtle Grid Lines */}
        <div className="absolute inset-0 opacity-3">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={`grid-${i}`}
              className="absolute w-full h-px bg-white/10"
              style={{ top: `${i * 8}%` }}
              animate={{
                opacity: [0.02, 0.1, 0.02],
                scaleX: [0.9, 1, 0.9],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                delay: i * 0.4,
                ease: "easeInOut"
              }}
            />
          ))}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={`grid-v-${i}`}
              className="absolute h-full w-px bg-white/10"
              style={{ left: `${i * 8}%` }}
              animate={{
                opacity: [0.02, 0.1, 0.02],
                scaleY: [0.9, 1, 0.9],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                delay: i * 0.4,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 4,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="flex relative z-10">
        <Sidebar
          currentView={currentView}
          onViewChange={setCurrentView}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
          onLogout={handleLogout}
        />
        
        <main className="flex-1 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="h-screen overflow-y-auto"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Task Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSubmit={handleAddTask}
        darkMode={darkMode}
      />

      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: darkMode ? '#1f2937' : '#ffffff',
            color: darkMode ? '#ffffff' : '#000000',
            border: darkMode ? '1px solid #374151' : '1px solid #e5e7eb',
            backdropFilter: darkMode ? 'blur(10px)' : 'none',
          },
        }}
      />
    </motion.div>
  );
}; 