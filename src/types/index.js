// Task interface structure
export const TaskPriority = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent'
};

export const GoalType = {
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly'
};

export const GoalUnit = {
  TASKS: 'tasks',
  HOURS: 'hours',
  POINTS: 'points'
};

export const ViewType = {
  DASHBOARD: 'dashboard',
  CALENDAR: 'calendar',
  TASKS: 'tasks',
  ANALYTICS: 'analytics',
  SETTINGS: 'settings'
};

// Helper functions for type checking
export const createTask = (data) => ({
  id: '',
  title: '',
  description: '',
  priority: TaskPriority.MEDIUM,
  category: '',
  estimatedDuration: 60,
  deadline: new Date(),
  completed: false,
  scheduledSlots: [],
  tags: [],
  createdAt: new Date(),
  updatedAt: new Date(),
  ...data
});

export const createScheduledSlot = (data) => ({
  id: '',
  taskId: '',
  start: new Date(),
  end: new Date(),
  duration: 0,
  ...data
});

export const createGoal = (data) => ({
  id: '',
  title: '',
  description: '',
  type: GoalType.DAILY,
  target: 0,
  current: 0,
  unit: GoalUnit.TASKS,
  createdAt: new Date(),
  ...data
});

export const createUser = (data) => ({
  id: '',
  name: '',
  availableHours: {},
  preferences: {
    theme: 'light',
    workingHours: { start: '09:00', end: '17:00' },
    breakDuration: 15,
    focusSessionDuration: 25
  },
  ...data
});

export const createCalendarEvent = (data) => ({
  id: '',
  title: '',
  start: new Date(),
  end: new Date(),
  resource: null,
  color: '',
  ...data
});