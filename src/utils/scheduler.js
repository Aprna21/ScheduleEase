import { generateId } from './helpers';

export function scheduleTask(task, existingTasks) {
  const now = new Date();
  const deadline = new Date(task.deadline);
  const durationMs = task.estimatedDuration * 60 * 1000;
  
  // Get all existing scheduled slots
  const existingSlots = existingTasks.flatMap(t => t.scheduledSlots || []);
  
  // Simple scheduling algorithm - find next available slot
  const workingHours = { start: 9, end: 17 }; // 9 AM to 5 PM
  const slots = [];
  let remainingDuration = task.estimatedDuration;
  
  // Start from tomorrow if deadline is not today
  let currentDate = new Date(now);
  if (deadline.getDate() !== now.getDate()) {
    currentDate.setDate(currentDate.getDate() + 1);
  }
  currentDate.setHours(workingHours.start, 0, 0, 0);
  
  while (remainingDuration > 0 && currentDate < deadline) {
    const slotDuration = Math.min(remainingDuration, 120); // Max 2 hours per slot
    const slotEnd = new Date(currentDate.getTime() + slotDuration * 60 * 1000);
    
    // Check if this slot conflicts with existing ones
    const hasConflict = existingSlots.some(slot => {
      const slotStart = new Date(slot.start);
      const slotEndTime = new Date(slot.end);
      return (currentDate < slotEndTime && slotEnd > slotStart);
    });
    
    if (!hasConflict && slotEnd.getHours() <= workingHours.end) {
      slots.push({
        id: generateId(),
        taskId: task.id,
        start: new Date(currentDate),
        end: new Date(slotEnd),
        duration: slotDuration,
      });
      
      remainingDuration -= slotDuration;
      currentDate = new Date(slotEnd.getTime() + 15 * 60 * 1000); // 15 min break
    } else {
      // Move to next hour or next day
      if (currentDate.getHours() >= workingHours.end - 1) {
        currentDate.setDate(currentDate.getDate() + 1);
        currentDate.setHours(workingHours.start, 0, 0, 0);
      } else {
        currentDate.setHours(currentDate.getHours() + 1, 0, 0, 0);
      }
    }
  }
  
  return slots;
}

export function optimizeSchedule(tasks) {
  // Sort tasks by priority and deadline
  const sortedTasks = [...tasks].sort((a, b) => {
    const priorityWeights = { urgent: 4, high: 3, medium: 2, low: 1 };
    const priorityDiff = priorityWeights[b.priority] - priorityWeights[a.priority];
    
    if (priorityDiff !== 0) return priorityDiff;
    
    return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
  });
  
  // Reschedule all tasks in optimized order
  const optimizedTasks = [];
  
  for (const task of sortedTasks) {
    if (!task.completed) {
      const newSlots = scheduleTask(task, optimizedTasks);
      optimizedTasks.push({
        ...task,
        scheduledSlots: newSlots,
      });
    } else {
      optimizedTasks.push(task);
    }
  }
  
  return optimizedTasks;
}