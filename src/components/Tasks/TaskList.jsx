import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  Check, 
  Edit3, 
  Trash2,
  Clock,
  AlertCircle
} from 'lucide-react';
import { useTasks } from '../../hooks/useTasks';
import { useSettings } from '../../hooks/useSettings';
import { playNotificationSound } from '../../utils/notifications';
import { TaskModal } from './TaskModal';
import { formatDuration, getPriorityColor, getCategoryColor, isOverdue, getTimeUntilDeadline } from '../../utils/helpers';

export function TaskList({ darkMode }) {
  const { tasks, toggleTaskComplete, deleteTask, addTask, updateTask } = useTasks();
  const { settings } = useSettings();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(undefined);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesPriority = filterPriority === 'all' || task.priority === filterPriority;
    const matchesCategory = filterCategory === 'all' || task.category === filterCategory;
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'completed' && task.completed) ||
                         (filterStatus === 'pending' && !task.completed) ||
                         (filterStatus === 'overdue' && !task.completed && isOverdue(task.deadline));

    return matchesSearch && matchesPriority && matchesCategory && matchesStatus;
  });

  const categories = [...new Set(tasks.map(task => task.category))];

  const handleAddTask = () => {
    setEditingTask(undefined);
    setIsModalOpen(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleSubmitTask = (taskData) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
    } else {
      addTask(taskData);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };

  const taskCardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      y: -20,
      scale: 0.95,
      transition: {
        duration: 0.2
      }
    }
  };

  const floatingVariants = {
    animate: {
      y: [0, -5, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  return (
    <motion.div 
      className={`p-8 space-y-8 relative overflow-hidden ${
        darkMode ? 'bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950 min-h-screen' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 min-h-screen'
      }`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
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
            Tasks
          </motion.h1>
          <motion.p 
            className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            Manage and organize your tasks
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
          onClick={handleAddTask}
          className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg flex items-center space-x-2 shadow-lg hover:shadow-xl transition-all duration-200"
        >
          <motion.div
            whileHover={{ rotate: 90 }}
            transition={{ duration: 0.3 }}
          >
            <Plus className="w-5 h-5" />
          </motion.div>
          <span>Add Task</span>
        </motion.button>
      </motion.div>

      {/* Filters */}
      <motion.div 
        className={`${
          darkMode ? 'bg-slate-900/90 backdrop-blur-sm border-purple-600/30 shadow-2xl' : 'bg-white'
        } p-6 rounded-xl shadow-lg border ${
          darkMode ? 'border-purple-600/30' : 'border-gray-200'
        } mb-8 relative overflow-hidden`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        whileHover={{ 
          scale: 1.01,
          boxShadow: darkMode 
            ? "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.3)"
            : "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
        }}
      >
        {/* Enhanced animated background */}
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{
            background: darkMode 
              ? "radial-gradient(circle at 20% 80%, #a855f7 0%, transparent 50%), radial-gradient(circle at 80% 20%, #3b82f6 0%, transparent 50%), linear-gradient(45deg, transparent 30%, rgba(168, 85, 247, 0.1) 50%, transparent 70%)"
              : "radial-gradient(circle at 20% 80%, #60a5fa 0%, transparent 50%), radial-gradient(circle at 80% 20%, #a78bfa 0%, transparent 50%)"
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
          {/* Search */}
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.02 }}
          >
            <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`} />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-10 pr-4 py-3 rounded-lg border transition-all duration-200 ${
                darkMode 
                  ? 'bg-gray-800/80 backdrop-blur-sm border-gray-600 text-white placeholder-gray-400 hover:border-gray-500 focus:border-blue-500' 
                  : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 hover:border-gray-400 focus:border-blue-500'
              } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
            />
          </motion.div>

          {/* Priority Filter */}
          <motion.select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            whileHover={{ scale: 1.02 }}
            className={`px-4 py-3 rounded-lg border transition-all duration-200 ${
              darkMode 
                ? 'bg-gray-800/80 backdrop-blur-sm border-gray-600 text-white hover:border-gray-500' 
                : 'bg-white border-gray-300 text-gray-900 hover:border-gray-400'
            } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </motion.select>

          {/* Category Filter */}
          <motion.select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            whileHover={{ scale: 1.02 }}
            className={`px-4 py-3 rounded-lg border transition-all duration-200 ${
              darkMode 
                ? 'bg-gray-800/80 backdrop-blur-sm border-gray-600 text-white hover:border-gray-500' 
                : 'bg-white border-gray-300 text-gray-900 hover:border-gray-400'
            } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          >
            <option value="all">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </motion.select>

          {/* Status Filter */}
          <motion.select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            whileHover={{ scale: 1.02 }}
            className={`px-4 py-3 rounded-lg border transition-all duration-200 ${
              darkMode 
                ? 'bg-gray-800/80 backdrop-blur-sm border-gray-600 text-white hover:border-gray-500' 
                : 'bg-white border-gray-300 text-gray-900 hover:border-gray-400'
            } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
            <option value="overdue">Overdue</option>
          </motion.select>
        </div>
      </motion.div>

      {/* Task List */}
      <motion.div 
        className="space-y-4"
        variants={containerVariants}
      >
        <AnimatePresence>
          {filteredTasks.map((task, index) => (
            <motion.div
              key={task.id}
              variants={taskCardVariants}
              whileHover={{ 
                scale: 1.01,
                y: -2,
                boxShadow: darkMode 
                  ? "0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.3)"
                  : "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
              className={`${
                darkMode ? 'bg-gray-900/80 backdrop-blur-sm border-gray-700' : 'bg-white'
              } p-6 rounded-xl shadow-lg border ${
                darkMode ? 'border-gray-700' : 'border-gray-200'
              } ${task.completed ? 'opacity-75' : ''} relative overflow-hidden transition-all duration-200`}
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 opacity-5"
                animate={{
                  background: darkMode 
                    ? `radial-gradient(circle at ${30 + (index % 3) * 20}% ${40 + (index % 2) * 20}%, ${getPriorityColor(task.priority).replace('text-', '#').replace('-500', '')} 0%, transparent 50%)`
                    : `radial-gradient(circle at ${30 + (index % 3) * 20}% ${40 + (index % 2) * 20}%, ${getPriorityColor(task.priority).replace('text-', '#').replace('-500', '')} 0%, transparent 50%)`
                }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              
              <div className="flex items-start justify-between relative z-10">
                <div className="flex items-start space-x-4 flex-1">
                  {/* Completion Checkbox */}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      const before = task.completed;
                      toggleTaskComplete(task.id);
                      if (!before) {
                        playNotificationSound('complete', settings);
                      }
                    }}
                    className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                      task.completed
                        ? 'bg-green-500 border-green-500'
                        : darkMode
                        ? 'border-gray-600 hover:border-green-500'
                        : 'border-gray-300 hover:border-green-500'
                    }`}
                  >
                    <AnimatePresence>
                      {task.completed && (
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0, rotate: 180 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Check className="w-4 h-4 text-white" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>

                  {/* Task Content */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <motion.h3 
                        className={`text-lg font-semibold ${
                          task.completed 
                            ? darkMode ? 'text-gray-500 line-through' : 'text-gray-400 line-through'
                            : darkMode ? 'text-white' : 'text-gray-900'
                        }`}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        {task.title}
                      </motion.h3>
                      <motion.div 
                        className={`w-3 h-3 rounded-full ${getPriorityColor(task.priority)}`}
                        whileHover={{ scale: 1.5 }}
                      />
                      <motion.span 
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(task.category)} text-white`}
                        whileHover={{ scale: 1.05 }}
                      >
                        {task.category}
                      </motion.span>
                    </div>

                    {task.description && (
                      <motion.p 
                        className={`mb-3 ${
                          darkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                      >
                        {task.description}
                      </motion.p>
                    )}

                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <motion.div 
                        className="flex items-center space-x-1"
                        whileHover={{ scale: 1.05 }}
                      >
                        <motion.div
                          variants={floatingVariants}
                          animate="animate"
                        >
                          <Clock className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                        </motion.div>
                        <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>
                          {formatDuration(task.estimatedDuration)}
                        </span>
                      </motion.div>
                      
                      <motion.div 
                        className={`flex items-center space-x-1 ${
                          isOverdue(task.deadline) && !task.completed ? 'text-red-500' : darkMode ? 'text-gray-400' : 'text-gray-500'
                        }`}
                        whileHover={{ scale: 1.05 }}
                      >
                        <AnimatePresence>
                          {isOverdue(task.deadline) && !task.completed && (
                            <motion.div
                              initial={{ scale: 0, rotate: -180 }}
                              animate={{ scale: 1, rotate: 0 }}
                              exit={{ scale: 0, rotate: 180 }}
                              transition={{ duration: 0.3 }}
                            >
                              <AlertCircle className="w-4 h-4" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                        <span>
                          Due: {getTimeUntilDeadline(task.deadline)}
                        </span>
                      </motion.div>

                      {task.tags.length > 0 && (
                        <motion.div 
                          className="flex space-x-1"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.2 }}
                        >
                          {task.tags.map((tag, tagIndex) => (
                            <motion.span
                              key={tag}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.3 + tagIndex * 0.1 }}
                              whileHover={{ scale: 1.1 }}
                              className={`px-2 py-1 rounded text-xs ${
                                darkMode ? 'bg-gray-800/80 backdrop-blur-sm text-gray-300' : 'bg-gray-100 text-gray-600'
                              }`}
                            >
                              {tag}
                            </motion.span>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleEditTask(task)}
                    className={`p-2 rounded-lg transition-colors ${
                      darkMode ? 'hover:bg-gray-800/80 backdrop-blur-sm' : 'hover:bg-gray-100'
                    }`}
                  >
                    <Edit3 className={`w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => deleteTask(task.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      darkMode ? 'hover:bg-gray-800/80 backdrop-blur-sm' : 'hover:bg-gray-100'
                    }`}
                  >
                    <Trash2 className={`w-4 h-4 ${darkMode ? 'text-gray-400 hover:text-red-400' : 'text-gray-600 hover:text-red-600'}`} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredTasks.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className={`text-center py-12 ${
              darkMode ? 'bg-gray-900/80 backdrop-blur-sm border-gray-700' : 'bg-white'
            } rounded-xl shadow-lg border ${
              darkMode ? 'border-gray-700' : 'border-gray-200'
            } relative overflow-hidden`}
          >
            {/* Animated background */}
            <motion.div
              className="absolute inset-0 opacity-5"
              animate={{
                background: darkMode 
                  ? "radial-gradient(circle at 50% 50%, #6b7280 0%, transparent 50%)"
                  : "radial-gradient(circle at 50% 50%, #9ca3af 0%, transparent 50%)"
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            
            <motion.div 
              className={`mb-4 relative z-10 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
              variants={floatingVariants}
              animate="animate"
            >
              <Clock className="w-12 h-12 mx-auto" />
            </motion.div>
            <motion.h3 
              className={`text-xl font-semibold mb-2 relative z-10 ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              No tasks found
            </motion.h3>
            <motion.p 
              className={`relative z-10 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              {searchTerm || filterPriority !== 'all' || filterCategory !== 'all' || filterStatus !== 'all'
                ? 'Try adjusting your filters or search term'
                : 'Create your first task to get started'
              }
            </motion.p>
            {!searchTerm && filterPriority === 'all' && filterCategory === 'all' && filterStatus === 'all' && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddTask}
                className="mt-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg flex items-center space-x-2 mx-auto shadow-lg hover:shadow-xl transition-all duration-200 relative z-10"
              >
                <motion.div
                  whileHover={{ rotate: 90 }}
                  transition={{ duration: 0.3 }}
                >
                  <Plus className="w-5 h-5" />
                </motion.div>
                <span>Add Your First Task</span>
              </motion.button>
            )}
          </motion.div>
        )}
      </motion.div>

      {/* Task Modal */}
      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmitTask}
        task={editingTask}
        darkMode={darkMode}
      />
    </motion.div>
  );
}