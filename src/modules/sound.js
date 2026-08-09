let audioContext = null;

function getAudioContext() {
  if (!audioContext) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;

    if (!AudioContext) {
      return null;
    }

    audioContext = new AudioContext();
  }

  return audioContext;
}

export function initFlipSound() {
  const unlockAudio = async () => {
    const context = getAudioContext();

    if (context && context.state === "suspended") {
      await context.resume();
    }
  };

  window.addEventListener("pointerdown", unlockAudio, { once: true });

  window.addEventListener("keydown", unlockAudio, { once: true });
}

export function playFlipSound() {
  try {
    const context = getAudioContext();

    if (!context || context.state !== "running") {
      return;
    }

    const now = context.currentTime;

    /* hoher Pfeif-/Whoosh-Ton */
    const whistle = context.createOscillator();

    const whistleGain = context.createGain();

    whistle.type = "sine";

    whistle.frequency.setValueAtTime(1500, now);

    whistle.frequency.exponentialRampToValueAtTime(380, now + 0.45);

    whistleGain.gain.setValueAtTime(0.0001, now);

    whistleGain.gain.exponentialRampToValueAtTime(0.015, now + 0.02);

    whistleGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

    whistle.connect(whistleGain);

    whistleGain.connect(context.destination);

    /* tiefer Whoosh darunter */
    const whoosh = context.createOscillator();

    const whooshGain = context.createGain();

    whoosh.type = "triangle";

    whoosh.frequency.setValueAtTime(230, now);

    whoosh.frequency.exponentialRampToValueAtTime(75, now + 0.38);

    whooshGain.gain.setValueAtTime(0.0001, now);

    whooshGain.gain.exponentialRampToValueAtTime(0.025, now + 0.02);

    whooshGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

    whoosh.connect(whooshGain);

    whooshGain.connect(context.destination);

    whistle.start(now);

    whistle.stop(now + 0.46);

    whoosh.start(now);

    whoosh.stop(now + 0.4);
  } catch (error) {
    console.error("Flip-Sound Fehler:", error);
  }
}
