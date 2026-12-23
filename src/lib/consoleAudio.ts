// Lightweight Web Audio API retro console sound synthesizer (0 external assets)

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export type ConsoleSound =
  | "move"
  | "select"
  | "back"
  | "theme"
  | "achievement"
  | "attach"
  | "detach";

export function playConsoleSound(type: ConsoleSound, enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playTone = (
    freq: number,
    startOffset: number,
    duration: number,
    wave: OscillatorType = "triangle",
    volume = 0.06
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    gain.gain.setValueAtTime(volume, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration);
  };

  switch (type) {
    case "move":
      playTone(520, 0, 0.055, "triangle", 0.05);
      break;
    case "select":
      playTone(660, 0, 0.06, "triangle", 0.06);
      playTone(880, 0.055, 0.09, "triangle", 0.06);
      break;
    case "back":
      playTone(440, 0, 0.06, "triangle", 0.05);
      playTone(310, 0.055, 0.08, "triangle", 0.05);
      break;
    case "theme":
      playTone(587.33, 0, 0.05, "square", 0.035);
      playTone(783.99, 0.05, 0.08, "square", 0.035);
      break;
    case "achievement":
      playTone(523.25, 0, 0.08, "square", 0.045);
      playTone(659.25, 0.08, 0.08, "square", 0.045);
      playTone(783.99, 0.16, 0.08, "square", 0.045);
      playTone(1046.5, 0.24, 0.22, "square", 0.05);
      break;
    case "detach":
      // Crisp Joy-Con slide-off sound
      playTone(720, 0, 0.04, "triangle", 0.06);
      playTone(460, 0.045, 0.07, "triangle", 0.05);
      break;
    case "attach":
      // Iconic Switch snap-in double click
      playTone(480, 0, 0.04, "triangle", 0.06);
      playTone(920, 0.055, 0.075, "triangle", 0.07);
      break;
  }
}
