// Synthesize short garden cues lazily with the browser's built-in WebAudio API.
export function createSynth() {
  let audio = null;
  let muted = false;

  function context() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return null;
    if (!audio) audio = new Audio();
    if (audio.state === 'suspended') audio.resume();
    return audio;
  }

  function tone(frequency, duration, type = 'sine', offset = 0) {
    const ctx = context();
    if (!ctx || muted) return;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime + offset;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(80, frequency * .72), start + duration);
    gain.gain.setValueAtTime(.0001, start);
    gain.gain.exponentialRampToValueAtTime(.055, start + .012);
    gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
    oscillator.connect(gain); gain.connect(ctx.destination);
    oscillator.start(start); oscillator.stop(start + duration + .02);
  }

  return {
    toggle() {
      muted = !muted;
      return muted;
    },
    play(cue) {
      if (muted) return;
      if (cue === 'water') {
        tone(900, .2, 'sine'); tone(660, .18, 'triangle', .08);
      } else if (cue === 'plant') {
        tone(170, .16, 'triangle'); tone(220, .12, 'sine', .05);
      } else if (cue === 'harvest') {
        tone(520, .15, 'sine'); tone(780, .2, 'sine', .07);
      } else if (cue === 'coin') {
        tone(1047, .12, 'triangle'); tone(1318, .2, 'sine', .08);
      } else if (cue === 'rain') {
        tone(260, .32, 'sawtooth'); tone(390, .28, 'triangle', .12);
      } else if (cue === 'bell') {
        tone(784, .38, 'sine'); tone(587, .42, 'sine', .16);
      }
    },
  };
}
