import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calendar as BigCalendar, momentLocalizer, Views } from 'react-big-calendar';
import moment from 'moment';
import { useTasks } from '../../hooks/useTasks';
import { getPriorityColor } from '../../utils/helpers';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);

export function CalendarView({ darkMode }) {
  const { tasks } = useTasks();
  const [view, setView] = useState(Views.WEEK);
  const [date, setDate] = useState(new Date());

  const events = useMemo(() => {
    const calendarEvents = [];
    
    // Add task deadlines
    tasks.forEach(task => {
      if (!task.completed) {
        calendarEvents.push({
          id: `deadline-${task.id}`,
          title: `📅 ${task.title} (Deadline)`,
          start: new Date(task.deadline),
          end: new Date(new Date(task.deadline).getTime() + 30 * 60 * 1000), // 30 min slot
          resource: task,
          color: '#ef4444', // Red for deadlines
        });
      }
    });

    // Add scheduled slots
    tasks.forEach(task => {
      if (!task.completed && task.scheduledSlots) {
        task.scheduledSlots.forEach(slot => {
          calendarEvents.push({
            id: slot.id,
            title: `🎯 ${task.title}`,
            start: new Date(slot.start),
            end: new Date(slot.end),
            resource: task,
            color: getPriorityColor(task.priority).replace('bg-', '#').replace('-500', ''),
          });
        });
      }
    });

    return calendarEvents;
  }, [tasks]);

  const eventStyleGetter = (event) => {
    const style = {
      backgroundColor: event.color || '#3174ad',
      borderRadius: '8px',
      opacity: 0.8,
      color: 'white',
      border: '0px',
      display: 'block',
      fontSize: '12px',
      fontWeight: '500',
    };
    return { style };
  };

  const calendarStyle = {
    height: 600,
    backgroundColor: darkMode ? '#1f2937' : '#ffffff',
    color: darkMode ? '#ffffff' : '#000000',
  };

  return (
    <div className={`p-8 relative overflow-hidden ${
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
      <div className="flex justify-between items-center mb-8 relative z-10">
        <div>
          <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Calendar
          </h1>
          <p className={`mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            View your scheduled tasks and deadlines
          </p>
        </div>
        
        {/* View Controls */}
        <div className="flex space-x-2">
          {[
            { key: Views.MONTH, label: 'Month' },
            { key: Views.WEEK, label: 'Week' },
            { key: Views.DAY, label: 'Day' },
          ].map(({ key, label }) => (
            <motion.button
              key={key}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setView(key)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                view === key
                  ? 'bg-blue-500 text-white'
                  : darkMode
                  ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Calendar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`${
          darkMode ? 'bg-slate-900/90 backdrop-blur-sm border-purple-600/30 shadow-2xl' : 'bg-white'
        } p-6 rounded-xl shadow-lg border ${
          darkMode ? 'border-purple-600/30' : 'border-gray-200'
        } relative z-10`}
      >
        <div className={darkMode ? 'calendar-dark' : 'calendar-light'}>
          <BigCalendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            view={view}
            onView={setView}
            date={date}
            onNavigate={setDate}
            eventPropGetter={eventStyleGetter}
            style={calendarStyle}
            popup
            tooltipAccessor={(event) => `${event.title} - ${event.resource?.category || ''}`}
            formats={{
              timeGutterFormat: 'HH:mm',
              eventTimeRangeFormat: ({ start, end }) =>
                `${moment(start).format('HH:mm')} - ${moment(end).format('HH:mm')}`,
            }}
          />
        </div>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className={`mt-6 ${
          darkMode ? 'bg-slate-900/90 backdrop-blur-sm border-purple-600/30 shadow-2xl' : 'bg-white'
        } p-6 rounded-xl shadow-lg border ${
          darkMode ? 'border-purple-600/30' : 'border-gray-200'
        } relative z-10`}
      >
        <h3 className={`text-lg font-semibold mb-4 ${
          darkMode ? 'text-white' : 'text-gray-900'
        }`}>
          Legend
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              📅 Deadlines
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              🎯 Low Priority
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              🎯 Medium Priority
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              🎯 High Priority
            </span>
          </div>
        </div>
      </motion.div>

      {/* Calendar Styles */}
      <style jsx global>{`
        .calendar-dark .rbc-calendar {
          background-color: #1f2937;
          color: #ffffff;
        }
        
        .calendar-dark .rbc-header {
          background-color: #374151;
          color: #ffffff;
          border-bottom: 1px solid #4b5563;
        }
        
        .calendar-dark .rbc-today {
          background-color: #1e40af;
        }
        
        .calendar-dark .rbc-off-range-bg {
          background-color: #111827;
        }
        
        .calendar-dark .rbc-time-view {
          border: 1px solid #4b5563;
        }
        
        .calendar-dark .rbc-time-header {
          border-bottom: 1px solid #4b5563;
        }
        
        .calendar-dark .rbc-time-content {
          border-top: 1px solid #4b5563;
        }
        
        .calendar-dark .rbc-timeslot-group {
          border-bottom: 1px solid #374151;
        }
        
        .calendar-dark .rbc-time-slot {
          border-top: 1px solid #374151;
        }
        
        .calendar-dark .rbc-day-slot {
          border-left: 1px solid #4b5563;
        }
        
        .calendar-dark .rbc-current-time-indicator {
          background-color: #ef4444;
        }
        
        .rbc-event {
          border-radius: 8px !important;
          font-weight: 500 !important;
          font-size: 12px !important;
        }
        
        .rbc-event:focus {
          outline: 2px solid #3b82f6;
          outline-offset: 2px;
        }
      `}</style>
    </div>
  );
}