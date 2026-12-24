export type IntroAudio = {
  enable: () => Promise<boolean>;
  disable: () => Promise<void>;
  isPlaying: () => boolean;
  subscribe: (listener: () => void) => () => void;
  tick: () => void;
  whoosh: () => void;
  impact: () => void;
  close: () => Promise<void>;
};

let activeAudio: IntroAudio | null = null;
let pendingClose: Promise<void> | null = null;

export async function createIntroAudio(): Promise<IntroAudio> {
  if (activeAudio) return activeAudio;

  if (pendingClose) {
    await pendingClose;
  }

  if (activeAudio) return activeAudio;

  const ctx = new AudioContext();

  let enabled = false;
  let closed = false;
  let bedStarted = false;

  const sources = new Set<AudioScheduledSourceNode>();
  const listeners = new Set<() => void>();

  const isPlaying = () => enabled && ctx.state === "running";

  const notify = () => {
    listeners.forEach((listener) => listener());
  };

  const track = <T extends AudioScheduledSourceNode>(source: T) => {
    sources.add(source);

    source.addEventListener("ended", () => sources.delete(source), {
      once: true,
    });

    return source;
  };

  const stopSources = () => {
    sources.forEach((source) => {
      try {
        source.stop();
      } catch {
        // Source may already have stopped.
      }
    });

    sources.clear();
  };

  const tone = (
    type: OscillatorType,
    from: number,
    to: number,
    length: number,
    volume: number,
  ) => {
    if (!isPlaying()) return;

    const osc = track(ctx.createOscillator());
    const gain = ctx.createGain();

    const now = ctx.currentTime;

    osc.type = type;

    osc.frequency.setValueAtTime(from, now);
    osc.frequency.exponentialRampToValueAtTime(to, now + length);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(
      volume,
      now + Math.min(0.05, length / 4),
    );

    gain.gain.exponentialRampToValueAtTime(0.0001, now + length);

    osc.connect(gain).connect(ctx.destination);

    osc.start(now);
    osc.stop(now + length);
  };

  const whoosh = () => {
    if (!isPlaying()) return;

    const buffer = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate);

    const data = buffer.getChannelData(0);

    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / data.length);
    }

    const source = track(ctx.createBufferSource());
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    source.buffer = buffer;

    filter.type = "bandpass";

    filter.frequency.setValueAtTime(300, ctx.currentTime);

    filter.frequency.exponentialRampToValueAtTime(4000, ctx.currentTime + 1.5);

    gain.gain.value = 0.15;

    source.connect(filter).connect(gain).connect(ctx.destination);

    source.start();
  };

  const startBed = () => {
    if (bedStarted || !isPlaying()) return;

    bedStarted = true;

    tone("sine", 90, 35, 1.5, 0.4);
    tone("triangle", 55, 58, 8, 0.05);
  };

  const audio: IntroAudio = {
    enable: async () => {
      if (closed) return false;

      enabled = true;

      try {
        await ctx.resume();
      } catch (error) {
        enabled = false;
        notify();

        if (error instanceof DOMException && error.name === "NotAllowedError") {
          return false;
        }

        throw error;
      }

      if (!enabled || ctx.state !== "running") {
        enabled = false;
        notify();
        return false;
      }

      startBed();
      notify();

      return isPlaying();
    },

    disable: async () => {
      enabled = false;
      bedStarted = false;

      stopSources();
      notify();

      if (!closed && ctx.state === "running") {
        await ctx.suspend();
      }
    },

    isPlaying,

    subscribe: (listener) => {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },

    tick: () => {
      tone("triangle", 1400, 700, 0.18, 0.08);
    },

    whoosh,

    impact: () => {
      tone("sine", 120, 30, 1, 0.5);
    },

    close: () => {
      if (closed) {
        return pendingClose ?? Promise.resolve();
      }

      closed = true;
      enabled = false;

      stopSources();
      notify();
      listeners.clear();

      ctx.removeEventListener("statechange", notify);

      if (activeAudio === audio) {
        activeAudio = null;
      }

      pendingClose = ctx.close();

      const closing = pendingClose;

      void closing.then(
        () => {
          if (pendingClose === closing) {
            pendingClose = null;
          }
        },
        () => {
          if (pendingClose === closing) {
            pendingClose = null;
          }
        },
      );

      return closing;
    },
  };

  ctx.addEventListener("statechange", notify);

  activeAudio = audio;

  return audio;
}
