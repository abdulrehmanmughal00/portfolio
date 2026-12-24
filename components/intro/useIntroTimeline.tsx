import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import type { IntroAudio } from "./introAudio";

export const createIntroState = () => ({
  dust: 0,
  light: 0,
  sweep: -10,
  orbit: 0,
  push: 0,
  letters: Array.from("PORTFOLIO", () => ({ p: 0 })),
});
export type IntroState = ReturnType<typeof createIntroState>;

type Options = {
  state: IntroState;
  ready: boolean;
  root: RefObject<HTMLDivElement | null>;
  wipe: RefObject<HTMLDivElement | null>;
  audio: RefObject<IntroAudio | null>;
  onDone: () => void;
};

export function useIntroTimeline({
  state,
  ready,
  root,
  wipe,
  audio,
  onDone,
}: Options) {
  const timeline = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!ready) return;
    const tl = gsap.timeline({ onComplete: onDone });
    tl.to(state, { dust: 1, light: 1, duration: 1.5, ease: "power1.in" }, 0)
      .to(
        state.letters,
        { p: 1, duration: 1.2, stagger: 0.1, ease: "power3.out" },
        1.5,
      )
      .to(state, { sweep: 10, duration: 1.5, ease: "sine.inOut" }, 3.5)
      .to(state, { orbit: 1, duration: 1.5, ease: "power1.inOut" }, 5)
      .to(state, { push: 1, duration: 1.3, ease: "power3.in" }, 6.5)
      .fromTo(
        wipe.current,
        { xPercent: -100 },
        { xPercent: 100, duration: 1, ease: "power2.inOut" },
        7,
      )
      .to(root.current, { opacity: 0, duration: 0.5 }, 7.5);
    [2.7, 2.9, 3.1, 3.3, 3.5].forEach((t) =>
      tl.call(() => audio.current?.tick(), [], t),
    );
    tl.call(() => audio.current?.whoosh(), [], 3.5);
    tl.call(() => audio.current?.impact(), [], 7.2);
    timeline.current = tl;
    return () => {
      tl.kill();
      if (timeline.current === tl) timeline.current = null;
    };
  }, [ready, state, root, wipe, audio, onDone]);

  return timeline;
}
