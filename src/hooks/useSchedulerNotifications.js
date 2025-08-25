import { useEffect, useRef } from 'react';
import { notifyWithToast } from '../utils/notifications';

function minutesUntil(date) {
	const now = Date.now();
	return Math.round((new Date(date).getTime() - now) / 60000);
}

export function useSchedulerNotifications(tasks, settings) {
	const notifiedRef = useRef({ deadlines: new Set(), slots: new Set() });

	useEffect(() => {
		const interval = setInterval(() => {
			const snapshot = notifiedRef.current;
			const allTasks = Array.isArray(tasks) ? tasks : [];
			for (const task of allTasks) {
				if (!task || task.completed) continue;
				// Deadline soon (within 10 minutes)
				const minsToDeadline = minutesUntil(task.deadline);
				if (minsToDeadline <= 10 && minsToDeadline >= 0) {
					const key = `${task.id}-deadline-${minsToDeadline}`;
					if (!snapshot.deadlines.has(key)) {
						snapshot.deadlines.add(key);
						notifyWithToast(`Deadline in ${minsToDeadline} min: ${task.title}`, 'deadlineSoon', settings);
					}
				}

				// Scheduled slot start (within 5 minutes)
				for (const slot of task.scheduledSlots || []) {
					const mins = minutesUntil(slot.start);
					if (mins <= 5 && mins >= 0) {
						const skey = `${slot.id}-start-${mins}`;
						if (!snapshot.slots.has(skey)) {
							snapshot.slots.add(skey);
							notifyWithToast(`Starting soon: ${task.title}`, 'slotStart', settings);
						}
					}
				}
			}
		}, 30000); // check every 30s for responsiveness without being heavy
		return () => clearInterval(interval);
	}, [tasks, settings]);
}


