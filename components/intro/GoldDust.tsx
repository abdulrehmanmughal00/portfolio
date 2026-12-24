import { useFrame } from "@react-three/fiber";
import { useMemo } from "react";
import { AdditiveBlending, Color } from "three";
import type { IntroState } from "./useIntroTimeline";

const vertex = `
uniform float uTime;
void main() {
  vec3 p = position;
  p.x += sin(uTime * 0.3 + position.y) * 0.4;
  p.y += sin(uTime * 0.25 + position.x) * 0.4;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = 70.0 / -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
const fragment = `
uniform float uOpacity;
uniform vec3 uColor;
void main() {
  float d = length(gl_PointCoord - 0.5);
  gl_FragColor = vec4(uColor, (1.0 - smoothstep(0.0, 0.5, d)) * uOpacity);
}`;

export default function GoldDust({ state, count }: { state: IntroState; count: number }) {
  const positions = useMemo(
    () => Float32Array.from({ length: count * 3 }, (_, i) =>
      (Math.random() - 0.5) * [30, 18, 26][i % 3] - (i % 3 === 2 ? 6 : 0)),
    [count],
  );
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uOpacity: { value: 0 }, uColor: { value: new Color("#e8c992") } }),
    [],
  );

  useFrame(({ clock }) => {
    uniforms.uTime.value = clock.elapsedTime;
    uniforms.uOpacity.value = state.dust * 0.7;
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment}
        transparent depthWrite={false} blending={AdditiveBlending}
      />
    </points>
  );
}