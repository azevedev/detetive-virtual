// sounds.js

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

export const SoundFX = {
    playTone: (freq, type, duration, vol = 0.1) => {
        if (audioCtx.state === 'suspended') audioCtx.resume();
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
    },
    hover: () => {
        // High pitch blip
        SoundFX.playTone(800, 'sine', 0.1, 0.05);
    },
    click: () => {
        // Mechanical thud
        SoundFX.playTone(300, 'square', 0.15, 0.1);
    },
    ping: () => {
        // Finding a suspect element (High ping)
        SoundFX.playTone(1200, 'sine', 0.1, 0.05);
    },
    success: () => {
        // Major Chord Arpeggio
        const now = audioCtx.currentTime;
        [523.25, 659.25, 783.99].forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.1, now + (i * 0.1));
            gain.gain.exponentialRampToValueAtTime(0.01, now + (i * 0.1) + 0.3);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now + (i * 0.1));
            osc.stop(now + (i * 0.1) + 0.3);
        });
    },
    error: () => {
        // Slide down
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, audioCtx.currentTime);
        osc.frequency.linearRampToValueAtTime(50, audioCtx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
    }
};

export function toggleMusic() {
    const music = document.getElementById('bgMusic');
    if (!music) return;
    if (music.paused) {
        music.volume = 0.3;
        music.play().catch(e => console.log("Interaction required first"));
    } else {
        music.pause();
    }
}