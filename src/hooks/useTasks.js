import { useState, useEffect, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { generateId } from '../utils/helpers';
import { scheduleTask } from '../utils/scheduler';

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage('schedease-tasks', []);
  const [loading, setLoading] = useState(false);

  const addTask = useCallback((taskData) => {
    const newTask = {
      ...taskData,
      id: generateId(),
      completed: false,
      scheduledSlots: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Auto-schedule the task
    const scheduledSlots = scheduleTask(newTask, tasks);
    newTask.scheduledSlots = scheduledSlots;

    setTasks(prev => [...prev, newTask]);
    return newTask;
  }, [tasks, setTasks]);

  const updateTask = useCallback((id, updates) => {
    setTasks(prev => prev.map(task => 
      task.id === id 
        ? { ...task, ...updates, updatedAt: new Date() }
        : task
    ));
  }, [setTasks]);

  const deleteTask = useCallback((id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, [setTasks]);

  const toggleTaskComplete = useCallback((id) => {
    setTasks(prev => prev.map(task => 
      task.id === id 
        ? { ...task, completed: !task.completed, updatedAt: new Date() }
        : task
    ));
  }, [setTasks]);

  const rescheduleTask = useCallback((taskId, newSlots) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, scheduledSlots: newSlots, updatedAt: new Date() }
        : task
    ));
  }, [setTasks]);

  const getTasksByCategory = useCallback((category) => {
    return tasks.filter(task => task.category === category);
  }, [tasks]);

  const getOverdueTasks = useCallback(() => {
    const now = new Date();
    return tasks.filter(task => 
      !task.completed && 
      new Date(task.deadline) < now
    );
  }, [tasks]);

  const getUpcomingTasks = useCallback((days = 7) => {
    const now = new Date();
    const future = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
    return tasks.filter(task => 
      !task.completed && 
      new Date(task.deadline) >= now && 
      new Date(task.deadline) <= future
    );
  }, [tasks]);

  return {
    tasks,
    loading,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    rescheduleTask,
    getTasksByCategory,
    getOverdueTasks,
    getUpcomingTasks,
  };
}