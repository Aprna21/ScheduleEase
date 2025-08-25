let audioContext = null;

export function getAudioContext() {
	if (typeof window === 'undefined') return null;
	const AudioContextRef = window.AudioContext || window.webkitAudioContext;
	if (!AudioContextRef) return null;
	if (!audioContext) {
		try {
			audioContext = new AudioContextRef();
		} catch (_) {
			return null;
		}
	}
	return audioContext;
}

export async function ensureAudioContextRunning() {
	const ctx = getAudioContext();
	if (!ctx) return false;
	if (ctx.state === 'suspended') {
		try {
			await ctx.resume();
			return true;
		} catch (_) {
			return false;
		}
	}
	return true;
}

export function playToneWithContext({ frequency = 880, durationMs = 140, volume = 0.3, type = 'sine' } = {}) {
	const ctx = getAudioContext();
	if (!ctx) return;

	const oscillator = ctx.createOscillator();
	const gain = ctx.createGain();
	oscillator.type = type;
	oscillator.frequency.value = frequency;

	// Simple envelope to avoid clicks
	const now = ctx.currentTime;
	const attack = 0.01;
	const decay = 0.05;
	const sustain = volume;
	const release = 0.06;

	gain.gain.setValueAtTime(0.0001, now);
	gain.gain.exponentialRampToValueAtTime(sustain, now + attack);
	gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, sustain * 0.85), now + attack + decay);

	oscillator.connect(gain);
	gain.connect(ctx.destination);
	oscillator.start(now);

	const stopAt = now + Math.max(0.05, durationMs / 1000);
	gain.gain.setTargetAtTime(0.0001, stopAt, release);
	oscillator.stop(stopAt + release);
}

function scheduleTone(ctx, frequency, startTime, durationSec, volume, type = 'sine') {
	const osc1 = ctx.createOscillator();
	const osc2 = ctx.createOscillator();
	const gain = ctx.createGain();

	osc1.type = type;
	osc1.frequency.value = frequency;
	// Slight detune for richness
	osc1.detune.value = -3;

	osc2.type = 'sine';
	osc2.frequency.value = frequency * 2; // gentle second harmonic
	osc2.detune.value = 4;

	const now = startTime;
	const attack = 0.01;
	const decay = 0.06;
	const sustain = volume;
	const release = 0.12;

	gain.gain.setValueAtTime(0.0001, now);
	gain.gain.exponentialRampToValueAtTime(sustain, now + attack);
	gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, sustain * 0.7), now + attack + decay);

	osc1.connect(gain);
	osc2.connect(gain);
	gain.connect(ctx.destination);

	osc1.start(now);
	osc2.start(now);

	const stopAt = now + durationSec;
	gain.gain.setTargetAtTime(0.0001, stopAt, release);
	osc1.stop(stopAt + release);
	osc2.stop(stopAt + release);
}

export function playReminderChime(masterVolume = 0.4) {
	const ctx = getAudioContext();
	if (!ctx) return;
	const now = ctx.currentTime + 0.01;
	const baseVolume = Math.max(0.02, Math.min(1, masterVolume));

	// Pleasant upward arpeggio: E5 -> G5 -> B5
	const notes = [659.25, 783.99, 987.77];
	notes.forEach((freq, idx) => {
		const start = now + idx * 0.09;
		scheduleTone(ctx, freq, start, 0.22, baseVolume * 0.55, 'triangle');
	});

	// Soft low underline at start for warmth (C5)
	scheduleTone(ctx, 523.25, now, 0.18, baseVolume * 0.35, 'sine');
}

export function playReminderPing(masterVolume = 0.4) {
	const ctx = getAudioContext();
	if (!ctx) return;
	const now = ctx.currentTime + 0.01;
	const v = Math.max(0.02, Math.min(1, masterVolume));
	// Two quick pips: A5 -> C6
	scheduleTone(ctx, 880.0, now, 0.12, v * 0.55, 'triangle');
	scheduleTone(ctx, 1046.5, now + 0.1, 0.12, v * 0.5, 'sine');
}

export function playReminderBell(masterVolume = 0.4) {
	const ctx = getAudioContext();
	if (!ctx) return;
	const now = ctx.currentTime + 0.01;
	const v = Math.max(0.02, Math.min(1, masterVolume));
	// Bell-like: D6 main + a faint higher partial
	scheduleTone(ctx, 1174.7, now, 0.28, v * 0.5, 'sine');
	scheduleTone(ctx, 1479.9, now, 0.22, v * 0.25, 'triangle');
}

export function playReminderDigital(masterVolume = 0.4) {
	const ctx = getAudioContext();
	if (!ctx) return;
	const now = ctx.currentTime + 0.01;
	const v = Math.max(0.02, Math.min(1, masterVolume));
	// Digital UI style: short square-ish bleeps
	scheduleTone(ctx, 740.0, now, 0.09, v * 0.55, 'square');
	scheduleTone(ctx, 880.0, now + 0.08, 0.09, v * 0.5, 'square');
}

export function playReminderSoft(masterVolume = 0.4) {
	const ctx = getAudioContext();
	if (!ctx) return;
	const now = ctx.currentTime + 0.01;
	const v = Math.max(0.02, Math.min(1, masterVolume));
	// Soft and low: G5 -> A5
	scheduleTone(ctx, 783.99, now, 0.18, v * 0.35, 'sine');
	scheduleTone(ctx, 880.0, now + 0.1, 0.18, v * 0.32, 'sine');
}

export function playReminderWood(masterVolume = 0.4) {
	const ctx = getAudioContext();
	if (!ctx) return;
	const now = ctx.currentTime + 0.01;
	const v = Math.max(0.02, Math.min(1, masterVolume));
	// Woodblock-like quick tick using triangle
	scheduleTone(ctx, 1200.0, now, 0.07, v * 0.5, 'triangle');
	scheduleTone(ctx, 800.0, now + 0.06, 0.06, v * 0.35, 'triangle');
}

export function playReminderByName(name, masterVolume = 0.4) {
	switch ((name || 'chime').toLowerCase()) {
		case 'ping':
			return playReminderPing(masterVolume);
		case 'bell':
			return playReminderBell(masterVolume);
		case 'digital':
			return playReminderDigital(masterVolume);
		case 'soft':
			return playReminderSoft(masterVolume);
		case 'wood':
			return playReminderWood(masterVolume);
		case 'chime':
		default:
			return playReminderChime(masterVolume);
	}
}


