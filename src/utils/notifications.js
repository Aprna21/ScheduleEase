import toast from 'react-hot-toast';
import { ensureAudioContextRunning, playToneWithContext, playReminderByName } from './audio';

function parseTimeToDate(timeStr) {
	const [h, m] = timeStr.split(':').map(Number);
	const d = new Date();
	d.setHours(h, m || 0, 0, 0);
	return d;
}

export function isWithinDnd(now, settings) {
	if (!settings?.dndEnabled) return false;
	const start = parseTimeToDate(settings.dndStart || '22:00');
	const end = parseTimeToDate(settings.dndEnd || '07:00');
	const current = new Date(now);
	// Handle ranges that cross midnight
	if (end <= start) {
		return current >= start || current <= end;
	}
	return current >= start && current <= end;
}

// Use shared AudioContext so sounds work reliably after a user gesture
async function playTone(params) {
	const ok = await ensureAudioContextRunning();
	if (!ok) return;
	playToneWithContext(params);
}

export async function playNotificationSound(kind, settings) {
	if (!settings?.enableSound) return;
	if (isWithinDnd(new Date(), settings)) return;

	const volume = Math.max(0, Math.min(1, (settings.volume ?? 70) / 100));

	// Use selected reminder style for all notifications
	const ok = await ensureAudioContextRunning();
	if (!ok) return;
	playReminderByName(settings.soundName || 'chime', Math.max(0.12, volume * 0.6));
}

export function notifyWithToast(message, kind, settings) {
	if (!isWithinDnd(new Date(), settings)) {
		playNotificationSound(kind, settings);
	}
	toast(message);
}


