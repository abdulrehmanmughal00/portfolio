"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useRef, useSyncExternalStore } from "react";
import type { PointLight } from "three";
import GoldDust from "./GoldDust";
import GoldTitle from "./GoldTitle";
import type { IntroState } from "./useIntroTimeline";

type Props = { state: IntroState; onReady: () => void; onFail: () => void };

function subscribeToViewport(callback: () => void) {
  window.addEventListener("resize", callback, { passive: true });
  return () => window.removeEventListener("resize", callback);
}

function getMobileSnapshot() {
  return window.innerWidth < 700;
}

function getServerMobileSnapshot() {
  return false;
}

function Rig({ state, onReady }: Pick<Props, "state" | "onReady">) {
  const light = useRef<PointLight>(null);
  const started = useRef(false);
  const camera = useThree((s) => s.camera);

  useFrame(({ clock }) => {
    if (!started.current) { started.current = true; onReady(); }
    const angle = Math.sin(state.orbit * Math.PI * 2) * 0.55;
    const drift = Math.sin(clock.elapsedTime * 0.5) * 0.15 * (1 - state.push);
    camera.position.set(Math.sin(angle) * 12 + drift, Math.sin(state.orbit * Math.PI) * 1.4, Math.cos(angle) * 12);
    camera.lookAt(0, 0, 0);
    if (light.current) {
      light.current.position.x = state.sweep;
      light.current.intensity = state.light * 90;
    }
  });

  return <pointLight ref={light} position={[-10, 1, 3]} color="#ffe2ad" />;
}

export default function IntroScene({ state, onReady, onFail }: Props) {
  const mobile = useSyncExternalStore(
    subscribeToViewport,
    getMobileSnapshot,
    getServerMobileSnapshot,
  );
  return (
    <Canvas
      style={{ width: "100%", height: "100%" }}
      dpr={[1, mobile ? 1.5 : 2]}
      camera={{ fov: 35, position: [0, 0, 12] }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onFail, { once: true })}
    >
      <color attach="background" args={["#080807"]} />
      <fog attach="fog" args={["#080807", 14, 40]} />
      <ambientLight intensity={0.15} />
      <directionalLight position={[4, 6, 8]} intensity={1.4} color="#fff1d6" />
      <Environment resolution={256} frames={1}>
        <Lightformer intensity={3} color="#f7dfb0" position={[0, 5, 3]} scale={[12, 2, 1]} />
        <Lightformer intensity={2} color="#d9b47b" position={[-7, 0, 4]} scale={[3, 8, 1]} />
        <Lightformer intensity={1.5} color="#fff4e0" position={[7, -1, 5]} scale={[2, 6, 1]} />
        <Lightformer intensity={0.6} color="#d9b47b" position={[0, -5, 6]} scale={[10, 2, 1]} />
      </Environment>
      <Rig state={state} onReady={onReady} />
      <GoldTitle state={state} mobile={mobile} />
      <GoldDust state={state} count={mobile ? 250 : 900} />
    </Canvas>
  );
}