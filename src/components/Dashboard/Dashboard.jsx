import React from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  TrendingUp,
  Plus,
  Calendar as CalendarIcon
} from 'lucide-react';
import { useTasks } from '../../hooks/useTasks';
import { formatDuration, getPriorityColor, isOverdue, getTimeUntilDeadline } from '../../utils/helpers';

export function Dashboard({ darkMode, onViewChange, onAddTask }) {
  const { tasks, getOverdueTasks, getUpcomingTasks } = useTasks();
  
  const completedTasks = tasks.filter(task => task.completed);
  const activeTasks = tasks.filter(task => !task.completed);
  const overdueTasks = getOverdueTasks();
  const upcomingTasks = getUpcomingTasks(3);
  
  // Get current user data
  const getCurrentUser = () => {
    // Try to get current user first
    const currentUserData = localStorage.getItem('schedease-current-user');
    if (currentUserData) {
      return JSON.parse(currentUserData);
    }
    
    // If no current user, try to get the first user from users list
    const usersData = localStorage.getItem('schedease-users');
    if (usersData) {
      const users = JSON.parse(usersData);
      if (users.length > 0) {
        // Store the first user as current user
        localStorage.setItem('schedease-current-user', JSON.stringify(users[0]));
        return users[0];
      }
    }
    
    return null;
  };
  
  const currentUser = getCurrentUser();
  
  // Function to get greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    const firstName = currentUser?.fullName?.split(' ')[0] || 'User';
    
    if (hour >= 5 && hour < 12) {
      return `Good morning, ${firstName}! 🌅`;
    } else if (hour >= 12 && hour < 17) {
      return `Good afternoon, ${firstName}! ☀️`;
    } else if (hour >= 17 && hour < 21) {
      return `Good evening, ${firstName}! 🌆`;
    } else {
      return `Good night, ${firstName}! 🌙`;
    }
  };

  const stats = [
    {
      label: 'Active Tasks',
      value: activeTasks.length,
      icon: Clock,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      label: 'Completed',
      value: completedTasks.length,
      icon: CheckCircle,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      label: 'Overdue',
      value: overdueTasks.length,
      icon: AlertTriangle,
      color: 'text-red-500',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
    },
    {
      label: 'This Week',
      value: upcomingTasks.length,
      icon: TrendingUp,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const iconVariants = {
    hover: {
      scale: 1.1,
      rotate: 5,
      transition: { duration: 0.2 }
    }
  };

  return (
    <motion.div 
      className={`p-8 space-y-8 relative overflow-hidden ${
        darkMode ? 'bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 min-h-screen' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen'
      }`}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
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
        className="flex justify-between items-center relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <motion.h1 
            className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            {getGreeting()}
          </motion.h1>
          <motion.p 
            className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            Here's what's on your schedule today
          </motion.p>
        </div>
        <motion.button
          whileHover={{ 
            scale: 1.05,
            boxShadow: darkMode 
              ? "0 20px 25px -5px rgba(59, 130, 246, 0.4), 0 10px 10px -5px rgba(59, 130, 246, 0.2)"
              : "0 20px 25px -5px rgba(59, 130, 246, 0.3), 0 10px 10px -5px rgba(59, 130, 246, 0.1)"
          }}
          whileTap={{ scale: 0.95 }}
          onClick={onAddTask}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all duration-200"
        >
          <motion.div
            variants={iconVariants}
            whileHover="hover"
          >
            <Plus className="w-5 h-5" />
          </motion.div>
          <span>Add Task</span>
        </motion.button>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10"
        variants={containerVariants}
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.02,
                y: -5,
                boxShadow: darkMode 
                  ? "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.3)"
                  : "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
              className={`${
                darkMode ? 'bg-slate-900/90 backdrop-blur-sm border-purple-600/30 shadow-2xl' : 'bg-white'
              } p-6 rounded-xl shadow-lg border ${
                darkMode ? 'border-purple-600/30' : 'border-gray-200'
              } relative overflow-hidden`}
            >
              {/* Enhanced animated background */}
              <motion.div
                className="absolute inset-0 opacity-20"
                animate={{
                  background: darkMode 
                    ? `radial-gradient(circle at ${20 + index * 20}% ${30 + index * 15}%, ${stat.color.replace('text-', '#').replace('-500', '')} 0%, transparent 50%), linear-gradient(45deg, transparent 30%, rgba(168, 85, 247, 0.1) 50%, transparent 70%)`
                    : `radial-gradient(circle at ${20 + index * 20}% ${30 + index * 15}%, ${stat.color.replace('text-', '#').replace('-500', '')} 0%, transparent 50%)`
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <motion.p 
                    className={`text-sm font-medium ${
                      darkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    {stat.label}
                  </motion.p>
                  <motion.p 
                    className={`text-3xl font-bold mt-2 ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.1, type: "spring", stiffness: 200 }}
                  >
                    {stat.value}
                  </motion.p>
                </div>
                <motion.div 
                  className={`p-3 rounded-lg ${stat.bgColor}`}
                  variants={floatingVariants}
                  animate="animate"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Quick Actions & Recent Tasks */}
      <motion.div 
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10"
        variants={containerVariants}
      >
        {/* Quick Actions */}
        <motion.div
          variants={cardVariants}
          whileHover={{ 
            scale: 1.01,
            boxShadow: darkMode 
              ? "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.3)"
              : "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
          }}
          className={`${
            darkMode ? 'bg-slate-900/90 backdrop-blur-sm border-purple-600/30 shadow-2xl' : 'bg-white'
          } p-6 rounded-xl shadow-lg border ${
            darkMode ? 'border-purple-600/30' : 'border-gray-200'
          } relative overflow-hidden`}
        >
          {/* Enhanced animated background */}
          <motion.div
            className="absolute inset-0 opacity-20"
            animate={{
              background: darkMode 
                ? "radial-gradient(circle at 30% 70%, #a855f7 0%, transparent 50%), radial-gradient(circle at 70% 30%, #3b82f6 0%, transparent 50%), linear-gradient(45deg, transparent 30%, rgba(168, 85, 247, 0.1) 50%, transparent 70%)"
                : "radial-gradient(circle at 30% 70%, #60a5fa 0%, transparent 50%), radial-gradient(circle at 70% 30%, #a78bfa 0%, transparent 50%)"
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          
          <motion.h3 
            className={`text-xl font-semibold mb-6 relative z-10 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            Quick Actions
          </motion.h3>
          <div className="space-y-4 relative z-10">
            <motion.button
              whileHover={{ 
                scale: 1.02,
                x: 5,
                boxShadow: darkMode 
                  ? "0 10px 15px -3px rgba(59, 130, 246, 0.3)" 
                  : "0 10px 15px -3px rgba(59, 130, 246, 0.2)"
              }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onViewChange('calendar')}
              className={`w-full p-4 rounded-lg border-2 border-dashed transition-all duration-200 flex items-center space-x-3 ${
                darkMode 
                  ? 'border-purple-600/50 hover:border-blue-500 hover:bg-slate-800/50 backdrop-blur-sm shadow-lg' 
                  : 'border-gray-300 hover:border-blue-500 hover:bg-gray-50'
              }`}
            >
              <motion.div
                whileHover={{ rotate: 5 }}
                transition={{ duration: 0.2 }}
              >
                <CalendarIcon className={`w-5 h-5 ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`} />
              </motion.div>
              <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                View Calendar
              </span>
            </motion.button>
            <motion.button
              whileHover={{ 
                scale: 1.02,
                x: 5,
                boxShadow: darkMode 
                  ? "0 10px 15px -3px rgba(147, 51, 234, 0.3)" 
                  : "0 10px 15px -3px rgba(147, 51, 234, 0.2)"
              }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onViewChange('tasks')}
              className={`w-full p-4 rounded-lg border-2 border-dashed transition-all duration-200 flex items-center space-x-3 ${
                darkMode 
                  ? 'border-purple-600/50 hover:border-purple-500 hover:bg-slate-800/50 backdrop-blur-sm shadow-lg' 
                  : 'border-gray-300 hover:border-purple-500 hover:bg-gray-50'
              }`}
            >
              <motion.div
                whileHover={{ rotate: 5 }}
                transition={{ duration: 0.2 }}
              >
                <CheckCircle className={`w-5 h-5 ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`} />
              </motion.div>
              <span className={`${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                Manage Tasks
              </span>
            </motion.button>
          </div>
        </motion.div>

        {/* Upcoming Tasks */}
        <motion.div
          variants={cardVariants}
          whileHover={{ 
            scale: 1.01,
            boxShadow: darkMode 
              ? "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.3)"
              : "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
          }}
          className={`${
            darkMode ? 'bg-slate-900/90 backdrop-blur-sm border-purple-600/30 shadow-2xl' : 'bg-white'
          } p-6 rounded-xl shadow-lg border ${
            darkMode ? 'border-purple-600/30' : 'border-gray-200'
          } relative overflow-hidden`}
        >
          {/* Enhanced animated background */}
          <motion.div
            className="absolute inset-0 opacity-20"
            animate={{
              background: darkMode 
                ? "radial-gradient(circle at 70% 70%, #a855f7 0%, transparent 50%), radial-gradient(circle at 30% 30%, #3b82f6 0%, transparent 50%), linear-gradient(45deg, transparent 30%, rgba(168, 85, 247, 0.1) 50%, transparent 70%)"
                : "radial-gradient(circle at 70% 70%, #34d399 0%, transparent 50%), radial-gradient(circle at 30% 30%, #fbbf24 0%, transparent 50%)"
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          
          <motion.h3 
            className={`text-xl font-semibold mb-6 relative z-10 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            Upcoming Tasks
          </motion.h3>
          <div className="space-y-4 relative z-10">
            {upcomingTasks.slice(0, 4).map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 10, x: 20 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ 
                  scale: 1.02,
                  x: 5,
                  boxShadow: darkMode 
                    ? "0 4px 6px -1px rgba(0, 0, 0, 0.3)" 
                    : "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
                }}
                className={`p-4 rounded-lg border transition-all duration-200 ${
                  darkMode ? 'border-gray-700 bg-gray-800/50 backdrop-blur-sm' : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <motion.div 
                      className={`w-3 h-3 rounded-full ${getPriorityColor(task.priority)}`}
                      whileHover={{ scale: 1.5 }}
                    />
                    <div>
                      <p className={`font-medium ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {task.title}
                      </p>
                      <p className={`text-sm ${
                        darkMode ? 'text-gray-400' : 'text-gray-600'
                      }`}>
                        {task.category} • {formatDuration(task.estimatedDuration)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${
                      isOverdue(task.deadline) 
                        ? 'text-red-500' 
                        : darkMode ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      {getTimeUntilDeadline(task.deadline)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
            {upcomingTasks.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className={`text-center py-8 ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}
              >
                No upcoming tasks. Great job! 🎉
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}