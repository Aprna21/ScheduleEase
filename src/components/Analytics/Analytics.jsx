import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Clock, 
  Target, 
  Award,
  BarChart3,
  PieChart,
  Calendar as CalendarIcon
} from 'lucide-react';
import { useTasks } from '../../hooks/useTasks';
import { formatDuration, getPriorityColor } from '../../utils/helpers';

export function Analytics({ darkMode }) {
  const { tasks } = useTasks();
  
  const completedTasks = tasks.filter(task => task.completed);
  const activeTasks = tasks.filter(task => !task.completed);
  const overdueTasks = tasks.filter(task => !task.completed && new Date(task.deadline) < new Date());
  
  const totalEstimatedTime = tasks.reduce((acc, task) => acc + task.estimatedDuration, 0);
  const completedTime = completedTasks.reduce((acc, task) => acc + task.estimatedDuration, 0);
  
  const priorityStats = {
    urgent: tasks.filter(task => task.priority === 'urgent').length,
    high: tasks.filter(task => task.priority === 'high').length,
    medium: tasks.filter(task => task.priority === 'medium').length,
    low: tasks.filter(task => task.priority === 'low').length,
  };
  
  const categoryStats = tasks.reduce((acc, task) => {
    acc[task.category] = (acc[task.category] || 0) + 1;
    return acc;
  }, {});
  
  const completionRate = tasks.length > 0 ? (completedTasks.length / tasks.length) * 100 : 0;
  const onTimeRate = completedTasks.length > 0 ? 
    ((completedTasks.length - overdueTasks.length) / completedTasks.length) * 100 : 0;

  const stats = [
    {
      label: 'Completion Rate',
      value: `${Math.round(completionRate)}%`,
      icon: Target,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      description: `${completedTasks.length} of ${tasks.length} tasks completed`,
    },
    {
      label: 'Total Time Logged',
      value: formatDuration(completedTime),
      icon: Clock,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
      description: `${formatDuration(totalEstimatedTime)} estimated total`,
    },
    {
      label: 'On-Time Performance',
      value: `${Math.round(onTimeRate)}%`,
      icon: Award,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-900/20',
      description: 'Tasks completed before deadline',
    },
    {
      label: 'Active Tasks',
      value: activeTasks.length.toString(),
      icon: TrendingUp,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
      description: `${overdueTasks.length} overdue`,
    },
  ];

  return (
    <div className={`p-8 space-y-8 relative overflow-hidden ${
      darkMode ? 'bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 min-h-screen' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen'
    }`}>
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
      <div className="relative z-10">
        <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
          Analytics
        </h1>
        <p className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
          Track your productivity and task performance
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`${
                darkMode ? 'bg-slate-900/90 backdrop-blur-sm border-purple-600/30 shadow-2xl' : 'bg-white'
              } p-6 rounded-xl shadow-lg border ${
                darkMode ? 'border-purple-600/30' : 'border-gray-200'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="text-right">
                  <p className={`text-2xl font-bold ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {stat.value}
                  </p>
                </div>
              </div>
              <div>
                <p className={`font-medium ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {stat.label}
                </p>
                <p className={`text-sm mt-1 ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  {stat.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {/* Priority Distribution */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`${
            darkMode ? 'bg-slate-900/90 backdrop-blur-sm border-purple-600/30 shadow-2xl' : 'bg-white'
          } p-6 rounded-xl shadow-lg border ${
            darkMode ? 'border-purple-600/30' : 'border-gray-200'
          }`}
        >
          <div className="flex items-center space-x-3 mb-6">
            <BarChart3 className={`w-6 h-6 ${darkMode ? 'text-blue-400' : 'text-blue-500'}`} />
            <h3 className={`text-xl font-semibold ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Priority Distribution
            </h3>
          </div>
          
          <div className="space-y-4">
            {Object.entries(priorityStats).map(([priority, count]) => {
              const percentage = tasks.length > 0 ? (count / tasks.length) * 100 : 0;
              return (
                <div key={priority} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${getPriorityColor(priority)}`} />
                      <span className={`font-medium capitalize ${
                        darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {priority}
                      </span>
                    </div>
                    <span className={`text-sm ${
                      darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      {count} ({Math.round(percentage)}%)
                    </span>
                  </div>
                  <div className={`w-full h-2 rounded-full ${
                    darkMode ? 'bg-gray-700' : 'bg-gray-200'
                  }`}>
                    <div
                      className={`h-2 rounded-full ${getPriorityColor(priority)}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`${
            darkMode ? 'bg-slate-900/90 backdrop-blur-sm border-purple-600/30 shadow-2xl' : 'bg-white'
          } p-6 rounded-xl shadow-lg border ${
            darkMode ? 'border-purple-600/30' : 'border-gray-200'
          }`}
        >
          <div className="flex items-center space-x-3 mb-6">
            <PieChart className={`w-6 h-6 ${darkMode ? 'text-purple-400' : 'text-purple-500'}`} />
            <h3 className={`text-xl font-semibold ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Category Breakdown
            </h3>
          </div>
          
          <div className="space-y-3">
            {Object.entries(categoryStats)
              .sort(([,a], [,b]) => b - a)
              .slice(0, 6)
              .map(([category, count], index) => {
                const percentage = tasks.length > 0 ? (count / tasks.length) * 100 : 0;
                const colors = [
                  'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 
                  'bg-red-500', 'bg-purple-500', 'bg-pink-500'
                ];
                return (
                  <div key={category} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded ${colors[index % colors.length]}`} />
                      <span className={`font-medium ${
                        darkMode ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                        {category}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className={`text-sm font-medium ${
                        darkMode ? 'text-white' : 'text-gray-900'
                      }`}>
                        {count}
                      </span>
                      <span className={`text-xs ml-2 ${
                        darkMode ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        ({Math.round(percentage)}%)
                      </span>
                    </div>
                  </div>
                );
              })}
          </div>
        </motion.div>
      </div>

      {/* Productivity Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`relative z-10 ${
          darkMode ? 'bg-gray-800/95 backdrop-blur-sm' : 'bg-white/95 backdrop-blur-sm'
        } p-6 rounded-xl shadow-lg border ${
          darkMode ? 'border-gray-700' : 'border-gray-200'
        }`}
      >
        <div className="flex items-center space-x-3 mb-6">
          <CalendarIcon className={`w-6 h-6 ${darkMode ? 'text-green-400' : 'text-green-500'}`} />
          <h3 className={`text-xl font-semibold ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Productivity Insights
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className={`p-4 rounded-lg ${
            darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
          }`}>
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <span className={`font-medium ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Most Productive Category
              </span>
            </div>
            <p className={`text-lg font-bold ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {Object.entries(categoryStats).length > 0 
                ? Object.entries(categoryStats).sort(([,a], [,b]) => b - a)[0][0]
                : 'N/A'
              }
            </p>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {Object.entries(categoryStats).length > 0 
                ? `${Object.entries(categoryStats).sort(([,a], [,b]) => b - a)[0][1]} tasks`
                : 'No data'
              }
            </p>
          </div>
          
          <div className={`p-4 rounded-lg ${
            darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
          }`}>
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full" />
              <span className={`font-medium ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Average Task Duration
              </span>
            </div>
            <p className={`text-lg font-bold ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {tasks.length > 0 
                ? formatDuration(Math.round(totalEstimatedTime / tasks.length))
                : '0m'
              }
            </p>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Across all tasks
            </p>
          </div>
          
          <div className={`p-4 rounded-lg ${
            darkMode ? 'bg-gray-700/50' : 'bg-gray-50'
          }`}>
            <div className="flex items-center space-x-2 mb-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full" />
              <span className={`font-medium ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                Focus Score
              </span>
            </div>
            <p className={`text-lg font-bold ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              {Math.round(completionRate)}%
            </p>
            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Task completion rate
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}