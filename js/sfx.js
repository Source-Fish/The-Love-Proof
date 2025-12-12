// Audio Context Singleton
let audioCtx = null;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

// Simple Oscillator Beep
function playTone(freq, type, duration, vol = 0.1) {
    if (!audioCtx) initAudio();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(vol, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

export const SFX = {
    // Deep Thud (Heartbeat) - Low Sine
    heartbeat: () => {
        if (!audioCtx) initAudio();
        playTone(60, 'sine', 0.15, 0.5); // "Lub"
        setTimeout(() => playTone(50, 'sine', 0.4, 0.4), 150); // "Dub"
        // Haptic: distinct double pulse
        if (navigator.vibrate) navigator.vibrate([30, 50, 60]);
    },

    // Success Chime - high sine/triangle
    success: () => {
        if (!audioCtx) initAudio();
        playTone(523.25, 'sine', 1.5, 0.1); // C5
        setTimeout(() => playTone(659.25, 'sine', 1.5, 0.1), 100); // E5
        if (navigator.vibrate) navigator.vibrate(200);
    },

    // Click/Unlock
    click: () => {
        if (navigator.vibrate) navigator.vibrate(15);
    },

    // Initialize (Call on first user interaction)
    init: () => initAudio()
};
