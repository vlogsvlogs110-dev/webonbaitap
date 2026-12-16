// Rick Roll 8-bit Audio Melody generator using Web Audio API
// Plays: "Never gonna give you up, Never gonna let you down, Never gonna run around and desert you"

let audioCtx = null;
let isPlaying = false;

export function playRickRollAudio() {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    if (!audioCtx) {
      audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    // Frequencies for notes
    const NOTES = {
      C4: 261.63,
      D4: 293.66,
      Eb4: 311.13,
      F4: 349.23,
      G4: 392.00,
      Ab4: 415.30,
      Bb4: 466.16,
      C5: 523.25,
      D5: 587.33,
      Eb5: 622.25,
      F5: 698.46,
      G5: 783.99,
      REST: 0
    };

    // Melody: [note, duration (ms)]
    const melody = [
      // Intro drum/riff
      ['REST', 100],
      ['Bb4', 150], ['C5', 150], ['D5', 150], ['C5', 250],
      ['REST', 100],
      // "Ne-ver gon-na give you up"
      ['F4', 180], ['G4', 180], ['Bb4', 180], ['G4', 180],
      ['D5', 300], ['D5', 300], ['C5', 400],
      ['REST', 150],
      // "Ne-ver gon-na let you down"
      ['F4', 180], ['G4', 180], ['Bb4', 180], ['G4', 180],
      ['C5', 300], ['C5', 300], ['Bb4', 350], ['A4', 150], ['G4', 350],
      ['REST', 150],
      // "Ne-ver gon-na run a-round"
      ['F4', 180], ['G4', 180], ['Bb4', 180], ['G4', 180],
      ['Bb4', 250], ['C5', 250], ['A4', 250], ['G4', 250], ['F4', 350],
      // "and de-sert you"
      ['F4', 180], ['C5', 250], ['Bb4', 500]
    ];

    let startTime = audioCtx.currentTime + 0.05;

    melody.forEach(([note, durMs]) => {
      const freq = NOTES[note] || 0;
      const durSec = durMs / 1000;

      if (freq > 0) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        // Retro synth sound: sawtooth or square
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.18, startTime);
        gain.gain.exponentialRampToValueAtTime(0.01, startTime + durSec - 0.02);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(startTime);
        osc.stop(startTime + durSec);
      }
      startTime += durSec;
    });

    return () => {
      if (audioCtx && audioCtx.state !== 'closed') {
        try {
          audioCtx.suspend();
        } catch (e) {}
      }
    };
  } catch (e) {
    console.error('Lỗi phát Rick Roll audio:', e);
    return null;
  }
}
