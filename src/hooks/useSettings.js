import { useLocalStorage } from './useLocalStorage';

// Centralized app settings persisted to localStorage
export function useSettings() {
	const [settings, setSettings] = useLocalStorage('schedelease-settings', {
		// Notification sound (single normal reminder sound)
		enableSound: true,
		volume: 70, // 0-100
		soundName: 'chime',
		// Quiet hours (Do Not Disturb)
		dndEnabled: false,
		dndStart: '22:00',
		dndEnd: '07:00',
	});

	return {
		settings,
		setSettings,
	};
}


