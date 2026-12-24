import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { CanvasTexture, Group, MeshStandardMaterial, RepeatWrapping } from "three";
import { Font } from "three/examples/jsm/loaders/FontLoader.js";
import { TextGeometry } from "three/examples/jsm/geometries/TextGeometry.js";
import fontData from "three/examples/fonts/helvetiker_bold.typeface.json";
import type { IntroState } from "./useIntroTimeline";

function brushedTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d")!;
  for (let y = 0; y < 512; y++) {
    const v = 150 + Math.random() * 105;
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, 512, 1);
  }
  const texture = new CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  return texture;
}

export default function GoldTitle({ state, mobile }: { state: IntroState; mobile: boolean }) {
  const group = useRef<Group>(null);
  const letters = useRef<(Group | null)[]>([]);
  const size = useThree((s) => s.size);

  const { glyphs, width } = useMemo(() => {
    const font = new Font(fontData);
    let x = 0;
    const glyphs = Array.from("PORTFOLIO", (char) => {
      const geometry = new TextGeometry(char, {
        font, size: 1.4, depth: 0.5, curveSegments: mobile ? 6 : 12,
        bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.04, bevelSegments: mobile ? 2 : 5,
      });
      geometry.computeBoundingBox();
      const { min, max } = geometry.boundingBox!;
      const w = max.x - min.x;
      geometry.translate(-min.x - w / 2, -0.7, -0.25);
      const center = x + w / 2;
      x += w + 0.16;
      return { geometry, center };
    });
    const width = x - 0.16;
    glyphs.forEach((g) => (g.center -= width / 2));
    return { glyphs, width };
  }, [mobile]);

  // Brushed gold with a moving highlight band added to the standard shader
  const { material, texture, sweep } = useMemo(() => {
    const texture = brushedTexture();
    const sweep = { value: -10 };
    const material = new MeshStandardMaterial({
      color: "#d9b47b", metalness: 1, roughness: 0.38, roughnessMap: texture,
    });
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uSweep = sweep;
      shader.vertexShader = "varying vec3 vPos;\n" + shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvPos = (modelMatrix * vec4(position, 1.0)).xyz;",
      );
      shader.fragmentShader = "uniform float uSweep;\nvarying vec3 vPos;\n" + shader.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        "#include <emissivemap_fragment>\nfloat band = vPos.x - uSweep + vPos.y * 0.6;\ntotalEmissiveRadiance += vec3(1.0, 0.72, 0.38) * exp(-band * band * 3.0) * 0.8;",
      );
    };
    return { material, texture, sweep };
  }, []);

  useEffect(() => () => glyphs.forEach((g) => g.geometry.dispose()), [glyphs]);
  useEffect(() => () => { material.dispose(); texture.dispose(); }, [material, texture]);

  useFrame(() => {
    const visibleWidth = 2 * Math.tan((35 * Math.PI) / 360) * 12 * (size.width / size.height);
    group.current?.scale.setScalar(Math.min(1, (visibleWidth * 0.86) / width));
    group.current?.position.setZ(state.push * 11);
    sweep.value = state.sweep;

    glyphs.forEach((glyph, i) => {
      const letter = letters.current[i];
      if (!letter) return;
      const p = state.letters[i].p;
      const away = 1 - p;
      const side = i % 2 ? 1 : -1;
      letter.visible = p > 0;
      letter.position.set(glyph.center + side * away * (3 + (i % 3)), Math.sin(i * 2.3) * away * 5, -away * (22 + (i % 4) * 5));
      letter.rotation.set(away * side * 2.6, away * (i - 4) * 0.7, away * side * 1.2);
    });
  });

  return (
    <group ref={group}>
      {glyphs.map((glyph, i) => (
        <group key={i} ref={(node) => { letters.current[i] = node; }} visible={false}>
          <mesh geometry={glyph.geometry} material={material} />
        </group>
      ))}
    </group>
  );
}