
"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { createIntroAudio } from "./introAudio";
import type { IntroAudio } from "./introAudio";
import { createIntroState, useIntroTimeline } from "./useIntroTimeline";
import styles from "./intro.module.css";

const IntroScene = dynamic(() => import("./IntroScene"), {
  ssr: false,
});

const KEY = "portfolio-intro-seen";
let seen = false;

class SceneBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error("Portfolio intro scene failed:", error);
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function shouldSkip() {
  try {
    if (seen || sessionStorage.getItem(KEY)) return true;
  } catch (error) {
    console.warn("Could not read intro session state:", error);
  }

  if (window.location.hash) return true;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return true;
  }

  const gl = document.createElement("canvas").getContext("webgl2");

  return !gl;
}

export default function PortfolioIntro() {
  const [phase, setPhase] = useState<"pending" | "playing" | "done">(
    "pending",
  );
  const [ready, setReady] = useState(false);
  const [sound, setSound] = useState(false);
  const [state] = useState(createIntroState);

  const root = useRef<HTMLDivElement>(null);
  const wipe = useRef<HTMLDivElement>(null);

  const audio = useRef<IntroAudio | null>(null);
  const audioPromise = useRef<Promise<IntroAudio> | null>(null);

  const soundDesired = useRef(false);
  const audioCancelled = useRef(false);
  const audioGeneration = useRef(0);

  const userInteracted = useRef(false);
  const manuallyDisabled = useRef(false);

  const skipTimeout = useRef<number | null>(null);

  const closeAudio = useCallback(() => {
    audioCancelled.current = true;
    audioGeneration.current++;

    soundDesired.current = false;

    const current = audio.current;

    audio.current = null;
    audioPromise.current = null;

    if (current) {
      void current.close().catch((error) => {
        console.error("Audio cleanup failed:", error);
      });
    }
  }, []);

  const finish = useCallback(() => {
    if (skipTimeout.current !== null) {
      window.clearTimeout(skipTimeout.current);
      skipTimeout.current = null;
    }

    setSound(false);
    closeAudio();

    seen = true;

    try {
      sessionStorage.setItem(KEY, "1");
    } catch (error) {
      console.warn("Could not save intro session state:", error);
    }

    setPhase("done");
  }, [closeAudio]);

  const onReady = useCallback(() => {
    setReady(true);
  }, []);

  const timeline = useIntroTimeline({
    state,
    ready: ready && phase === "playing",
    root,
    wipe,
    audio,
    onDone: finish,
  });

  // Initialize audio and attempt autoplay.
  useEffect(() => {
    if (phase !== "playing") return;

    const generation = ++audioGeneration.current;

    audioCancelled.current = false;
    soundDesired.current = true;

    manuallyDisabled.current = false;
    userInteracted.current = false;

    setSound(false);

    let unsubscribe: (() => void) | null = null;

    const promise = createIntroAudio();
    audioPromise.current = promise;

    void promise
      .then(async (player) => {
        if (
          generation !== audioGeneration.current ||
          audioCancelled.current
        ) {
          await player.close().catch(console.error);
          return;
        }

        audio.current = player;

        const syncSoundState = () => {
          const playing = player.isPlaying();

          soundDesired.current = playing;
          setSound(playing);
        };

        unsubscribe = player.subscribe(syncSoundState);

        if (manuallyDisabled.current) return;

        const playing = await player.enable();

        if (audio.current !== player) return;

        soundDesired.current = playing;
        setSound(playing);
      })
      .catch((error) => {
        if (
          generation !== audioGeneration.current ||
          audioCancelled.current
        ) {
          return;
        }

        console.error("Audio initialization failed:", error);

        soundDesired.current = false;
        setSound(false);
      });

    return () => {
      unsubscribe?.();
      closeAudio();
    };
  }, [phase, closeAudio]);

  // First interaction automatically activates audio if autoplay was blocked.
  useEffect(() => {
    if (phase !== "playing") return;

    const activateAudio = async (event: Event) => {
      const target = event.target;

      if (
        target instanceof Element &&
        target.closest("[data-sound-control]")
      ) {
        return;
      }

      if (
        userInteracted.current ||
        manuallyDisabled.current
      ) {
        return;
      }

      userInteracted.current = true;

      try {
        const player =
          audio.current ?? (await audioPromise.current);

        if (!player || audioCancelled.current) return;

        const playing = await player.enable();

        if (audio.current !== player) return;

        soundDesired.current = playing;
        setSound(playing);
      } catch (error) {
        console.error("Audio activation failed:", error);
      }
    };

    document.addEventListener("pointerdown", activateAudio, true);
    document.addEventListener("keydown", activateAudio, true);

    return () => {
      document.removeEventListener("pointerdown", activateAudio, true);
      document.removeEventListener("keydown", activateAudio, true);
    };
  }, [phase]);

  // Decide whether intro should run.
  useEffect(() => {
    if (shouldSkip()) {
      finish();
    } else {
      setPhase("playing");
    }
  }, [finish]);

  // Lock page scrolling while intro plays.
  useEffect(() => {
    if (phase !== "playing") return;

    const page = document.querySelector(".site-shell");

    const previousInert = page?.getAttribute("inert") ?? null;
    const previousOverflow = document.documentElement.style.overflow;

    page?.setAttribute("inert", "");
    document.documentElement.style.overflow = "hidden";

    return () => {
      if (page) {
        if (previousInert === null) {
          page.removeAttribute("inert");
        } else {
          page.setAttribute("inert", previousInert);
        }
      }

      document.documentElement.style.overflow = previousOverflow;
    };
  }, [phase]);

  // Fallback if 3D scene does not become ready.
  useEffect(() => {
    if (phase !== "playing" || ready) return;

    const id = window.setTimeout(finish, 6000);

    return () => window.clearTimeout(id);
  }, [phase, ready, finish]);

  // Sound toggle: determine state from actual playback.
  const toggleSound = async () => {
    try {
      const player =
        audio.current ?? (await audioPromise.current);

      if (!player || audioCancelled.current) return;

      if (player.isPlaying()) {
        manuallyDisabled.current = true;
        soundDesired.current = false;

        setSound(false);

        await player.disable();
        return;
      }

      manuallyDisabled.current = false;
      userInteracted.current = true;
      soundDesired.current = true;

      const playing = await player.enable();

      if (audio.current !== player) return;

      soundDesired.current = playing;
      setSound(playing);
    } catch (error) {
      console.error("Sound toggle failed:", error);

      soundDesired.current = false;
      setSound(false);
    }
  };

  // Skip intro.
  const skip = () => {
    if (skipTimeout.current !== null) return;

    setSound(false);
    closeAudio();

    timeline.current?.kill();

    if (!root.current) {
      finish();
      return;
    }

    root.current.style.transition = "opacity .5s";
    root.current.style.opacity = "0";

    skipTimeout.current = window.setTimeout(() => {
      skipTimeout.current = null;
      finish();
    }, 500);
  };

  // Cleanup timeout.
  useEffect(() => {
    return () => {
      if (skipTimeout.current !== null) {
        window.clearTimeout(skipTimeout.current);
        skipTimeout.current = null;
      }
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      ref={root}
      className={
        phase === "pending"
          ? `${styles.root} ${styles.pending}`
          : styles.root
      }
      data-intro
    >
      <noscript>
        <style>{"[data-intro]{display:none!important}"}</style>
      </noscript>

      {phase === "playing" && (
        <>
          <h2 className={styles.srOnly}>
            Portfolio intro
          </h2>

          <div className={styles.stage} aria-hidden="true">
            <SceneBoundary onError={finish}>
              <IntroScene
                state={state}
                onReady={onReady}
                onFail={finish}
              />
            </SceneBoundary>
          </div>

          <div
            ref={wipe}
            className={styles.wipe}
            aria-hidden="true"
          />

          <div className={styles.controls}>
            <button
              type="button"
              data-sound-control
              onClick={toggleSound}
              aria-pressed={sound}
            >
              {sound ? "Sound off" : "Sound on"}
            </button>

            <button type="button" onClick={skip}>
              Skip intro
            </button>
          </div>
        </>
      )}
    </div>
  );
}
