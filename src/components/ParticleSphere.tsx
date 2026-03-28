import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

interface ParticleSphereProps {
  mouseX: number;
  mouseY: number;
  scrollProgress: number;
}

export default function ParticleSphere({ mouseX, mouseY, scrollProgress }: ParticleSphereProps) {
  const pointsRef = useRef<THREE.Points>(null!);
  const shaderRef = useRef<THREE.ShaderMaterial>(null!);

  const ringRef = useRef<THREE.Points>(null!);
  const ringShaderRef = useRef<THREE.ShaderMaterial>(null!);

  const { camera } = useThree();

  const COUNT = 5000;
  const RADIUS = 2.0;
  const REPULSION_RADIUS = 0.75;

  const RING_COUNT = 3000;

  const { positions, basePositions, phases, sizes, alphas } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const base = new Float32Array(COUNT * 3);
    const ph = new Float32Array(COUNT);
    const sz = new Float32Array(COUNT);
    const al = new Float32Array(COUNT);

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      // Fibonacci sphere — perfectly uniform surface distribution
      const goldenRatio = (1 + Math.sqrt(5)) / 2;
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / COUNT);

      const x = RADIUS * Math.sin(phi) * Math.cos(theta);
      const y = RADIUS * Math.sin(phi) * Math.sin(theta);
      const z = RADIUS * Math.cos(phi);

      pos.set([x, y, z], i3);
      base.set([x, y, z], i3);
      ph[i] = Math.random() * Math.PI * 2;

      // 3-tier size — tiny pinpoint dots
      const r = Math.random();
      if (r > 0.97) {
        sz[i] = 0.55 + Math.random() * 0.18; // ~3% slightly larger
        al[i] = 0.95;
      } else if (r > 0.87) {
        sz[i] = 0.30 + Math.random() * 0.15; // ~10% medium
        al[i] = 0.75;
      } else {
        sz[i] = 0.13 + Math.random() * 0.12; // ~87% tiny
        al[i] = 0.55;
      }
    }

    return { positions: pos, basePositions: base, phases: ph, sizes: sz, alphas: al };
  }, []);

  const { ringPositions, ringSizes, ringAlphas } = useMemo(() => {
    const pos = new Float32Array(RING_COUNT * 3);
    const sz = new Float32Array(RING_COUNT);
    const al = new Float32Array(RING_COUNT);

    for (let i = 0; i < RING_COUNT; i++) {
      const i3 = i * 3;
      // spread from radius 2.5 to 4.2
      const r = 2.5 + Math.random() * 1.7;
      const theta = Math.random() * Math.PI * 2;
      const x = r * Math.cos(theta);
      const z = r * Math.sin(theta);
      const y = (Math.random() - 0.5) * 0.1; // thin disk 

      pos.set([x, y, z], i3);

      const rand = Math.random();
      if (rand > 0.95) {
        sz[i] = 0.4;
        al[i] = 0.8;
      } else {
        sz[i] = 0.12;
        al[i] = 0.4;
      }
    }
    return { ringPositions: pos, ringSizes: sz, ringAlphas: al };
  }, []);

  const brightness = useRef(new Float32Array(COUNT).fill(0));
  const ringBrightness = useRef(new Float32Array(RING_COUNT).fill(0));
  const cameraZ = useRef(5.0);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const pts = pointsRef.current;
    if (!pts) return;

    const posAttr = pts.geometry.attributes.position.array as Float32Array;
    const brAttr = pts.geometry.attributes.brightness.array as Float32Array;

    // Slow elegant rotation
    pts.rotation.y = t * 0.06;
    pts.rotation.x = Math.sin(t * 0.03) * 0.04;

    // Rotate ring
    if (ringRef.current) {
      ringRef.current.rotation.y = t * 0.035;
    }

    // Mouse → world coordinates
    const mx = mouseX * 3.4;
    const my = mouseY * -3.4;

    const breathAmp = 0.022;
    const breathFreq = 0.45;

    // Scroll phases:
    // 0.0 – 0.55 : camera zooms in
    // 0.55 – 0.75 : particles SPLIT (diverge left/right like curtain)
    // 0.75 – 1.0  : particles fade, next section visible
    const splitProgress = Math.max(0, Math.min(1, (scrollProgress - 0.52) / 0.25));

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      const bx = basePositions[i3];
      const by = basePositions[i3 + 1];
      const bz = basePositions[i3 + 2];

      // Breathing pulse
      const breath = 1.0 + breathAmp * Math.sin(t * breathFreq + phases[i]);
      let tx = bx * breath;
      let ty = by * breath;
      let tz = bz * breath;

      // Mouse repulsion — localized quadratic falloff
      const dx = posAttr[i3] - mx;
      const dy = posAttr[i3 + 1] - my;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < REPULSION_RADIUS && dist > 0.001) {
        const t0 = 1 - dist / REPULSION_RADIUS;
        const force = t0 * t0 * 0.32;
        tx += (dx / dist) * force;
        ty += (dy / dist) * force;
        brAttr[i] = Math.min(brAttr[i] + 0.1, 1.0);
      } else {
        brAttr[i] = Math.max(brAttr[i] - 0.03, 0.0);
      }

      // SPLIT EFFECT: particles diverge horizontally
      // Left-hemisphere goes left, right-hemisphere goes right
      if (splitProgress > 0) {
        const ease = splitProgress * splitProgress * (3 - 2 * splitProgress); // smoothstep
        const splitDir = bx >= 0 ? 1 : -1; // split direction by original x position
        const splitAmt = ease * 3.5;
        tx += splitDir * splitAmt * (0.5 + Math.abs(bx) / RADIUS * 0.5);
        // Slight vertical spread
        ty += (by / (RADIUS + 0.001)) * ease * 0.8;
      }

      // Smooth lerp toward target
      posAttr[i3] += (tx - posAttr[i3]) * 0.045;
      posAttr[i3 + 1] += (ty - posAttr[i3 + 1]) * 0.045;
      posAttr[i3 + 2] += (tz - posAttr[i3 + 2]) * 0.045;
    }

    pts.geometry.attributes.position.needsUpdate = true;
    pts.geometry.attributes.brightness.needsUpdate = true;

    // Camera zoom: z=5 → z=1.2 as user scrolls 0→55%
    const zoomProgress = Math.min(scrollProgress / 0.52, 1.0);
    const targetZ = 5.0 - zoomProgress * 3.8;
    cameraZ.current += (targetZ - cameraZ.current) * 0.055;
    (camera as THREE.PerspectiveCamera).position.z = cameraZ.current;

    if (shaderRef.current) {
      shaderRef.current.uniforms.uTime.value = t;
      shaderRef.current.uniforms.uSplit.value = splitProgress;
      shaderRef.current.uniforms.uScrollFade.value = scrollProgress;
    }

    if (ringShaderRef.current) {
      ringShaderRef.current.uniforms.uTime.value = t;
      ringShaderRef.current.uniforms.uSplit.value = splitProgress;
      ringShaderRef.current.uniforms.uScrollFade.value = scrollProgress;
    }
  });

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uSplit: { value: 0 },
    uScrollFade: { value: 0 },
  }), []);

  const ringUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uSplit: { value: 0 },
    uScrollFade: { value: 0 },
  }), []);

  // Shared shader code
  const vertexShader = `
    attribute float size;
    attribute float alpha;
    attribute float brightness;

    varying float vAlpha;
    varying float vBrightness;
    varying float vDepth;

    void main() {
      vAlpha      = alpha;
      vBrightness = brightness;

      vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
      // Back particles slightly dimmer (depth cue)
      vDepth = clamp((-mvPos.z - 0.5) / 5.0, 0.0, 1.0);

      // Small crisp screen-size
      gl_PointSize = size * (75.0 / -mvPos.z);
      gl_Position  = projectionMatrix * mvPos;
    }
  `;

  const fragmentShader = `
    uniform float uSplit;
    uniform float uScrollFade;
    varying float vAlpha;
    varying float vBrightness;
    varying float vDepth;

    void main() {
      vec2  uv = gl_PointCoord - 0.5;
      float r  = length(uv);
      if (r > 0.5) discard;

      // === HARD FLAT DOT — zero blur, zero glow ===
      if (r > 0.38) discard; // sharp circular cutoff

      float alpha = vAlpha;

      // Depth dimming only (back = slightly darker)
      alpha *= (1.0 - vDepth * 0.35);

      // Scroll fade
      float splitFade = 1.0 - uSplit * uSplit;
      float scrollFade = 1.0 - smoothstep(0.70, 0.92, uScrollFade);
      alpha *= splitFade * scrollFade;

      // Theme red
      vec3 color = mix(
        vec3(0.6, 0.04, 0.04),  // dark red (dim)
        vec3(0.95, 0.12, 0.12), // vivid red (bright)
        vAlpha
      );

      gl_FragColor = vec4(color, alpha);
    }
  `;

  const ringFragmentShader = `
    uniform float uSplit;
    uniform float uScrollFade;
    varying float vAlpha;
    varying float vBrightness;
    varying float vDepth;

    void main() {
      vec2  uv = gl_PointCoord - 0.5;
      float r  = length(uv);
      if (r > 0.5) discard;

      // === HARD FLAT DOT — zero blur, zero glow ===
      if (r > 0.38) discard; // sharp circular cutoff

      float alpha = vAlpha;

      // Depth dimming only (back = slightly darker)
      alpha *= (1.0 - vDepth * 0.35);

      // Scroll fade
      float splitFade = 1.0 - uSplit * uSplit;
      float scrollFade = 1.0 - smoothstep(0.70, 0.92, uScrollFade);
      alpha *= splitFade * scrollFade;

      // Theme #fff5f5
      vec3 color = mix(
        vec3(0.85, 0.78, 0.78),  // dim version of #ffecec
        vec3(1.0, 0.96, 0.96),   // bright #fff5f5
        vAlpha
      );

      gl_FragColor = vec4(color, alpha);
    }
  `;


  return (
    <group>
      {/* Original Core Sphere */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={positions} count={COUNT} itemSize={3} />
          <bufferAttribute attach="attributes-size" array={sizes} count={COUNT} itemSize={1} />
          <bufferAttribute attach="attributes-alpha" array={alphas} count={COUNT} itemSize={1} />
          <bufferAttribute attach="attributes-brightness" array={brightness.current} count={COUNT} itemSize={1} />
        </bufferGeometry>

        <shaderMaterial
          ref={shaderRef}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
        />
      </points>

      {/* New Saturn-Like Tilted Ring */}
      <points ref={ringRef} rotation={[0.3, 0, -0.15]}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" array={ringPositions} count={RING_COUNT} itemSize={3} />
          <bufferAttribute attach="attributes-size" array={ringSizes} count={RING_COUNT} itemSize={1} />
          <bufferAttribute attach="attributes-alpha" array={ringAlphas} count={RING_COUNT} itemSize={1} />
          <bufferAttribute attach="attributes-brightness" array={ringBrightness.current} count={RING_COUNT} itemSize={1} />
        </bufferGeometry>

        <shaderMaterial
          ref={ringShaderRef}
          transparent
          depthWrite={false}
          blending={THREE.NormalBlending}
          uniforms={ringUniforms}
          vertexShader={vertexShader}
          fragmentShader={ringFragmentShader}
        />
      </points>
    </group>
  );
}
